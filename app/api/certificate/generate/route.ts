import { NextResponse } from "next/server";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { getRouteClient, getAdminClient } from "@/lib/supabase-server";
import { getUser } from "@/lib/access";
import { isAdmin } from "@/lib/admin";
import { getCourse, type CourseMeta } from "@/lib/courses";
import { getLessons } from "@/lib/lessons";
import { generateCertificatePdf } from "@/lib/certificate";
import { APP_URL } from "@/lib/config";

export const runtime = "nodejs";

interface Eligible {
  ok: true;
  course: CourseMeta;
  fullName: string;
  totalLessons: number;
}
interface NotEligible {
  ok: false;
  status: number;
  error: string;
}

async function verify(
  supabase: SupabaseClient,
  user: User,
  courseSlug: string,
): Promise<Eligible | NotEligible> {
  const course = getCourse(courseSlug);
  if (!course) return { ok: false, status: 400, error: "Unknown course." };

  // Must own the course (or all-access) — admin/founder bypasses this.
  if (!isAdmin(user.email)) {
    const { data: purchase } = await supabase
      .from("purchases")
      .select("id")
      .eq("user_id", user.id)
      .in("course_slug", [courseSlug, "all-access"])
      .eq("status", "active")
      .limit(1);
    if (!purchase || purchase.length === 0) {
      return { ok: false, status: 403, error: "You don’t have access to this course." };
    }
  }

  // Must have completed every lesson
  const lessons = getLessons(course.slug);
  const { data: progress } = await supabase
    .from("lesson_progress")
    .select("lesson_slug")
    .eq("user_id", user.id)
    .eq("course_slug", courseSlug);
  const done = new Set((progress ?? []).map((r) => r.lesson_slug));
  if (!lessons.every((l) => done.has(l.slug))) {
    return {
      ok: false,
      status: 400,
      error: "Complete every lesson in this course to earn your certificate.",
    };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .maybeSingle();
  const fullName =
    profile?.full_name ||
    (user.user_metadata?.full_name as string) ||
    user.email ||
    "MastermindAI Student";

  return { ok: true, course, fullName, totalLessons: lessons.length };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/** The durable issuance record. The row's uuid IS the public verification code
 *  and its issued_at is the completion date — stable across every download. */
async function ensureCertificateRow(
  fallback: SupabaseClient,
  userId: string,
  courseSlug: string,
): Promise<{ id: string; issuedAt: string } | null> {
  const admin = getAdminClient() ?? fallback;
  const { data: existing } = await admin
    .from("certificates")
    .select("id, issued_at")
    .eq("user_id", userId)
    .eq("course_slug", courseSlug)
    .maybeSingle();
  if (existing) return { id: existing.id, issuedAt: existing.issued_at };

  const { data: created, error } = await admin
    .from("certificates")
    .insert({ user_id: userId, course_slug: courseSlug })
    .select("id, issued_at")
    .single();
  if (error || !created) {
    console.error("[certificate] row insert failed", error);
    return null;
  }
  return { id: created.id, issuedAt: created.issued_at };
}

async function buildPdf(
  supabase: SupabaseClient,
  user: User,
  courseSlug: string,
): Promise<
  | { ok: true; pdf: Uint8Array; row: { id: string; issuedAt: string } }
  | NotEligible
> {
  const result = await verify(supabase, user, courseSlug);
  if (!result.ok) return result;

  const row = await ensureCertificateRow(supabase, user.id, courseSlug);
  if (!row) {
    return { ok: false, status: 500, error: "Could not record the certificate." };
  }

  const pdf = await generateCertificatePdf({
    fullName: result.fullName,
    courseName: result.course.name,
    totalLessons: result.totalLessons,
    issuedDate: formatDate(row.issuedAt),
    courseColor: result.course.color,
    certificateId: row.id,
    verifyUrl: `${APP_URL}/verify/${row.id}`,
  });
  return { ok: true, pdf, row };
}

// POST — verify, issue, store in Supabase Storage, return the share URLs.
export async function POST(req: Request) {
  const supabase = getRouteClient();
  const user = await getUser(supabase);
  if (!user || !supabase) {
    return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  }

  let courseSlug = "";
  try {
    ({ courseSlug } = await req.json());
  } catch {
    /* ignore */
  }

  const built = await buildPdf(supabase, user, courseSlug);
  if (!built.ok) {
    return NextResponse.json({ error: built.error }, { status: built.status });
  }

  const admin = getAdminClient() ?? supabase;
  const path = `${user.id}/${courseSlug}.pdf`;
  let certificateUrl: string | null = null;
  try {
    await admin.storage.from("certificates").upload(path, Buffer.from(built.pdf), {
      contentType: "application/pdf",
      upsert: true,
    });
    certificateUrl =
      admin.storage.from("certificates").getPublicUrl(path).data.publicUrl ?? null;
    await admin
      .from("certificates")
      .update({ certificate_url: certificateUrl })
      .eq("id", built.row.id);
  } catch (e) {
    console.error("[certificate] storage upload failed", e);
  }

  return NextResponse.json({
    ok: true,
    certificateId: built.row.id,
    verifyUrl: `${APP_URL}/verify/${built.row.id}`,
    certificateUrl,
  });
}

// GET — verify, issue, and stream the PDF as a direct download.
export async function GET(req: Request) {
  const supabase = getRouteClient();
  const user = await getUser(supabase);
  if (!user || !supabase) {
    return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  }

  const courseSlug = new URL(req.url).searchParams.get("course") ?? "";
  const built = await buildPdf(supabase, user, courseSlug);
  if (!built.ok) {
    return NextResponse.json({ error: built.error }, { status: built.status });
  }

  return new NextResponse(Buffer.from(built.pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="MastermindAI-${courseSlug}-certificate.pdf"`,
    },
  });
}
