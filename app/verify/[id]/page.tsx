import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import { getAdminClient } from "@/lib/supabase-server";
import { getCourse } from "@/lib/courses";
import { getLessons } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "Verify Certificate",
  description:
    "Confirm the authenticity of a MastermindAI certificate of completion.",
  robots: { index: false },
};

// Public page — anyone with the certificate id can confirm it's genuine,
// no MastermindAI account required. Lookup runs server-side with the service
// client; the id is an unguessable uuid, and only name/course/date are shown.
export default async function VerifyPage({
  params,
}: {
  params: { id: string };
}) {
  const admin = getAdminClient();
  let cert: {
    fullName: string;
    courseName: string;
    totalLessons: number;
    issuedAt: string;
    id: string;
  } | null = null;

  const isUuid =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
      params.id,
    );

  if (admin && isUuid) {
    const { data: row } = await admin
      .from("certificates")
      .select("id, user_id, course_slug, issued_at")
      .eq("id", params.id)
      .maybeSingle();
    const course = row ? getCourse(row.course_slug) : undefined;
    if (row && course) {
      const { data: profile } = await admin
        .from("profiles")
        .select("full_name, email")
        .eq("id", row.user_id)
        .maybeSingle();
      cert = {
        id: row.id,
        fullName: profile?.full_name || profile?.email || "MastermindAI Student",
        courseName: course.name,
        totalLessons: getLessons(course.slug).length,
        issuedAt: new Date(row.issued_at).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
      };
    }
  }

  return (
    <section className="relative min-h-[70vh] overflow-hidden bg-obsidian">
      <div className="absolute inset-0 hero-glow" aria-hidden />
      <Container className="relative flex flex-col items-center pb-24 pt-32 text-center lg:pt-40">
        <SectionLabel>Certificate Verification</SectionLabel>

        {cert ? (
          <>
            <div className="mt-8 flex h-16 w-16 items-center justify-center rounded-full bg-[#2E9E6B]">
              <svg
                viewBox="0 0 24 24"
                className="h-8 w-8 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="mt-6 font-serif text-3xl font-bold text-white sm:text-4xl">
              This certificate is genuine.
            </h1>
            <div className="mt-10 w-full max-w-md rounded-2xl border border-gold/40 bg-white/5 p-8 text-left">
              <dl className="space-y-5">
                {[
                  ["Awarded to", cert.fullName],
                  ["Course", `${cert.courseName} — ${cert.totalLessons} lessons`],
                  ["Completed", cert.issuedAt],
                  ["Certificate ID", cert.id],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                      {label}
                    </dt>
                    <dd className="mt-1 break-all text-[15px] text-white/90">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <p className="mt-6 max-w-md text-sm text-white/45">
              Issued by MastermindAI upon completion of every lesson in the
              course.
            </p>
          </>
        ) : (
          <>
            <h1 className="mt-8 font-serif text-3xl font-bold text-white sm:text-4xl">
              Certificate not found.
            </h1>
            <p className="mt-4 max-w-md text-white/55">
              No certificate matches this ID. Check the link for typos — or the
              certificate may have been revoked.
            </p>
          </>
        )}

        <Link
          href="/"
          className="mt-10 text-sm font-semibold text-white/60 transition-colors hover:text-white"
        >
          ← MastermindAI
        </Link>
      </Container>
    </section>
  );
}
