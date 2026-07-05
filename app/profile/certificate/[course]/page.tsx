import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import Container from "@/components/ui/Container";
import CopyLinkButton from "@/components/CopyLinkButton";
import { getCourse } from "@/lib/courses";
import { getLessons } from "@/lib/lessons";
import { getServerClient, getAdminClient } from "@/lib/supabase-server";
import { getUser, getPurchasedSlugs, hasAccess, getCompletedLessons } from "@/lib/access";
import { isAdmin } from "@/lib/admin";
import { APP_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Certificate",
  robots: { index: false },
};

export default async function CertificatePage({
  params,
}: {
  params: { course: string };
}) {
  const course = getCourse(params.course);
  if (!course) notFound();

  const supabase = getServerClient();
  const user = await getUser(supabase);
  if (!user) redirect(`/auth/login?redirect=/profile/certificate/${course.slug}`);

  const purchased = await getPurchasedSlugs(supabase, user.id);
  if (!isAdmin(user.email) && !hasAccess(purchased, course.slug)) {
    redirect(`/courses/${course.slug}`);
  }

  const lessons = getLessons(course.slug);
  const done = await getCompletedLessons(supabase, user.id, course.slug);
  const complete = lessons.length > 0 && done.length >= lessons.length;

  let fullName =
    (user.user_metadata?.full_name as string) || user.email || "MastermindAI Student";
  try {
    const { data } = await supabase!
      .from("profiles")
      .select("full_name")
      .eq("id", user.id)
      .maybeSingle();
    if (data?.full_name) fullName = data.full_name;
  } catch {
    /* ignore */
  }

  if (!complete) {
    return (
      <section className="bg-cloud">
        <Container className="flex min-h-[70vh] flex-col items-center justify-center py-28 text-center">
          <h1 className="font-serif text-3xl font-semibold text-night">
            Almost there.
          </h1>
          <p className="mt-3 max-w-md text-muted">
            Complete every lesson in {course.name} to unlock your certificate.
            You’ve finished {done.length} of {lessons.length}.
          </p>
          <Link href={`/courses/${course.slug}`} className="btn-gold mt-8">
            Continue the course
          </Link>
        </Container>
      </section>
    );
  }

  // The durable issuance record — the row's uuid is the public verification
  // code, and issued_at is the completion date (stable across visits).
  let certId: string | null = null;
  let issuedAtIso = new Date().toISOString();
  try {
    const admin = getAdminClient();
    if (admin) {
      const { data: existing } = await admin
        .from("certificates")
        .select("id, issued_at")
        .eq("user_id", user.id)
        .eq("course_slug", course.slug)
        .maybeSingle();
      if (existing) {
        certId = existing.id;
        issuedAtIso = existing.issued_at;
      } else {
        const { data: created } = await admin
          .from("certificates")
          .insert({ user_id: user.id, course_slug: course.slug })
          .select("id, issued_at")
          .single();
        if (created) {
          certId = created.id;
          issuedAtIso = created.issued_at;
        }
      }
    }
  } catch {
    /* certificate still viewable/downloadable without the record */
  }

  const issuedDate = new Date(issuedAtIso);
  const issued = issuedDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const verifyUrl = certId ? `${APP_URL}/verify/${certId}` : null;
  const linkedInUrl = certId
    ? `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${encodeURIComponent(
        course.name,
      )}&organizationName=${encodeURIComponent("MastermindAI")}&issueYear=${issuedDate.getFullYear()}&issueMonth=${
        issuedDate.getMonth() + 1
      }&certUrl=${encodeURIComponent(verifyUrl!)}&certId=${certId}`
    : null;

  return (
    <section className="bg-cloud">
      <Container className="py-28">
        <div className="mx-auto max-w-3xl">
          {/* Certificate */}
          <div className="rounded-2xl bg-obsidian p-3 shadow-card-hover">
            <div className="rounded-xl border-2 border-gold px-8 py-14 text-center sm:px-14">
              <p className="font-serif text-2xl font-bold text-gold">
                Mastermind<span className="text-gold">AI</span>
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-label text-gold/60">
                AI University
              </p>
              <div className="mx-auto my-6 h-px w-48 bg-gold/60" />

              <h1 className="font-serif text-2xl font-semibold text-white sm:text-3xl">
                Certificate of Completion
              </h1>
              <p className="mt-6 text-sm text-white/60">This certifies that</p>
              <p className="mt-2 font-serif text-3xl font-bold text-gold sm:text-4xl">
                {fullName}
              </p>
              <p className="mt-6 text-sm text-white/60">
                has successfully completed
              </p>
              <p className="mt-2 font-serif text-2xl text-white sm:text-3xl">
                {course.name}
              </p>
              <p className="mt-2 text-xs text-white/50">
                {lessons.length} lessons · MastermindAI Curriculum
              </p>

              <div className="mx-auto my-6 h-px w-48 bg-gold/60" />
              <p className="text-xs text-white/50">Issued {issued}</p>

              <div className="mt-6 flex items-center justify-center gap-2">
                {[0.35, 1, 0.35].map((opacity, i) => (
                  <span
                    key={i}
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: course.color, opacity }}
                  />
                ))}
              </div>

              {certId && (
                <p className="mt-6 break-all text-[11px] text-white/40">
                  Certificate ID: {certId}
                </p>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`/api/certificate/generate?course=${course.slug}`}
              className="btn-gold"
            >
              Download Certificate (PDF)
            </a>
            {linkedInUrl && (
              <a
                href={linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-dark"
              >
                Add to LinkedIn
              </a>
            )}
            {verifyUrl && (
              <CopyLinkButton
                url={verifyUrl}
                className="text-sm font-semibold text-violet hover:opacity-80"
              />
            )}
          </div>

          {verifyUrl && (
            <p className="mt-4 text-center text-xs text-muted">
              Anyone can confirm this certificate — no account needed — at{" "}
              <Link href={`/verify/${certId}`} className="font-semibold text-violet">
                {verifyUrl.replace(/^https?:\/\//, "")}
              </Link>
            </p>
          )}

          <div className="mt-6 text-center">
            <Link
              href="/profile"
              className="text-sm font-semibold text-muted hover:text-night"
            >
              ← Back to profile
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
