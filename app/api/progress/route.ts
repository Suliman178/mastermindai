import { NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getRouteClient, getAdminClient } from "@/lib/supabase-server";
import { getUser } from "@/lib/access";
import { getLessons } from "@/lib/lessons";
import { getCourse } from "@/lib/courses";

export const runtime = "nodejs";

// The moment the last lesson of a course is completed, issue the certificate
// automatically — no claim step. The row's uuid is the public verification
// code; downloads and the profile section key off this record.
async function issueCertificateIfComplete(
  supabase: SupabaseClient,
  userId: string,
  courseSlug: string,
) {
  try {
    if (!getCourse(courseSlug)) return;
    const lessons = getLessons(courseSlug as Parameters<typeof getLessons>[0]);
    if (!lessons.length) return;

    const { data: progress } = await supabase
      .from("lesson_progress")
      .select("lesson_slug")
      .eq("user_id", userId)
      .eq("course_slug", courseSlug);
    const done = new Set((progress ?? []).map((r) => r.lesson_slug));
    if (!lessons.every((l) => done.has(l.slug))) return;

    const admin = getAdminClient() ?? supabase;
    const { data: existing } = await admin
      .from("certificates")
      .select("id")
      .eq("user_id", userId)
      .eq("course_slug", courseSlug)
      .maybeSingle();
    if (!existing) {
      await admin.from("certificates").insert({
        user_id: userId,
        course_slug: courseSlug,
      });
    }
  } catch (e) {
    // Never block progress saving on certificate bookkeeping.
    console.error("[progress] certificate auto-issue failed", e);
  }
}

export async function POST(req: Request) {
  const supabase = getRouteClient();
  const user = await getUser(supabase);
  if (!user || !supabase) {
    return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  }

  let courseSlug = "";
  let lessonSlug = "";
  let completed = true;
  try {
    ({ courseSlug, lessonSlug, completed = true } = await req.json());
  } catch {
    /* ignore */
  }
  if (!courseSlug || !lessonSlug) {
    return NextResponse.json({ error: "Missing lesson." }, { status: 400 });
  }

  try {
    if (completed) {
      await supabase.from("lesson_progress").upsert(
        { user_id: user.id, course_slug: courseSlug, lesson_slug: lessonSlug },
        { onConflict: "user_id,course_slug,lesson_slug" },
      );
      await issueCertificateIfComplete(supabase, user.id, courseSlug);
    } else {
      await supabase
        .from("lesson_progress")
        .delete()
        .match({
          user_id: user.id,
          course_slug: courseSlug,
          lesson_slug: lessonSlug,
        });
    }
    return NextResponse.json({ ok: true, completed });
  } catch (e) {
    console.error("[progress]", e);
    return NextResponse.json(
      { error: "Could not save your progress. Please try again." },
      { status: 500 },
    );
  }
}

export async function GET(req: Request) {
  const supabase = getRouteClient();
  const user = await getUser(supabase);
  if (!user || !supabase) {
    return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  }

  const courseSlug = new URL(req.url).searchParams.get("courseSlug") ?? "";
  try {
    let query = supabase
      .from("lesson_progress")
      .select("course_slug, lesson_slug")
      .eq("user_id", user.id);
    if (courseSlug) query = query.eq("course_slug", courseSlug);
    const { data } = await query;
    return NextResponse.json({
      completed: (data ?? []).map((r) => r.lesson_slug),
    });
  } catch {
    return NextResponse.json({ completed: [] });
  }
}
