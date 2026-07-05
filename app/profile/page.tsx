import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import CourseProgress from "@/components/CourseProgress";
import BuyButton from "@/components/BuyButton";
import SignOutButton from "@/components/SignOutButton";
import { getAllCourseStats, getLessons } from "@/lib/lessons";
import { getServerClient } from "@/lib/supabase-server";
import { isAdmin } from "@/lib/admin";
import {
  getUser,
  getPurchasedSlugs,
  hasAccess,
  getCompletedLessons,
} from "@/lib/access";

export const metadata: Metadata = {
  title: "My Profile",
  robots: { index: false },
};

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: { purchase?: string };
}) {
  const supabase = getServerClient();
  const user = await getUser(supabase);
  if (!user) redirect("/auth/login?redirect=/profile");

  const name =
    (user.user_metadata?.full_name as string) ||
    user.email?.split("@")[0] ||
    "there";
  const admin = isAdmin(user.email);
  const purchased = await getPurchasedSlugs(supabase, user.id);
  const stats = getAllCourseStats();

  const courses = await Promise.all(
    stats.map(async (s) => {
      // Admin (founder) sees every course as unlocked.
      const isPurchased = admin || hasAccess(purchased, s.meta.slug);
      const total = s.lessonCount;
      const lessons = getLessons(s.meta.slug);
      const done = isPurchased
        ? await getCompletedLessons(supabase, user.id, s.meta.slug)
        : [];
      const doneSet = new Set(done);
      const continueSlug =
        lessons.find((l) => !doneSet.has(l.slug))?.slug ?? lessons[0]?.slug;
      return {
        meta: s.meta,
        total,
        completed: done.length,
        complete: total > 0 && done.length >= total,
        continueSlug,
        isPurchased,
      };
    }),
  );

  const myCourses = courses.filter((c) => c.isPurchased);
  const available = courses.filter((c) => !c.isPurchased);
  const earned = myCourses.filter((c) => c.complete);

  return (
    <>
      {/* HEADER */}
      <section className="relative overflow-hidden bg-obsidian">
        <div className="absolute inset-0 hero-glow" aria-hidden />
        <Container className="relative flex flex-col gap-4 pb-16 pt-32 sm:flex-row sm:items-end sm:justify-between lg:pt-40">
          <div>
            <SectionLabel>Your Dashboard</SectionLabel>
            <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Welcome back, {name}.
              {admin && (
                <span className="ml-3 align-middle text-base font-semibold text-gold">
                  Admin ✦
                </span>
              )}
            </h1>
          </div>
          <SignOutButton />
        </Container>
      </section>

      <section className="bg-cloud">
        <Container className="space-y-20 py-20">
          {searchParams?.purchase === "success" && (
            <div className="rounded-2xl border border-gold/40 bg-gold/10 p-5 text-center">
              <p className="font-serif text-lg font-semibold text-night">
                Payment confirmed — your course is unlocked. 🎉
              </p>
            </div>
          )}

          {/* MY COURSES */}
          <div>
            <SectionLabel color="#8B7BFF">My Courses</SectionLabel>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-night sm:text-3xl">
              Pick up where you left off.
            </h2>

            {myCourses.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-night/5 bg-white p-8 text-center shadow-card">
                <p className="text-muted">
                  You haven’t enrolled in any courses yet.
                </p>
                <Link href="/courses" className="btn-gold mt-5 inline-flex">
                  Browse courses
                </Link>
              </div>
            ) : (
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {myCourses.map((c) => (
                  <div
                    key={c.meta.slug}
                    className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-card"
                  >
                    <div className="h-1.5 w-full" style={{ backgroundColor: c.meta.color }} />
                    <div className="flex flex-1 flex-col p-7">
                      <h3 className="font-serif text-xl font-semibold text-night">
                        {c.meta.name}
                      </h3>
                      <div className="mt-5 flex-1">
                        <CourseProgress
                          completed={c.completed}
                          total={c.total}
                          color={c.meta.color}
                          theme="light"
                        />
                      </div>
                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <Link
                          href={`/courses/${c.meta.slug}/${c.continueSlug}`}
                          className="btn-gold"
                        >
                          {c.completed > 0 ? "Continue" : "Start"}
                        </Link>
                        {c.complete && (
                          <Link
                            href={`/profile/certificate/${c.meta.slug}`}
                            className="btn-outline-dark"
                          >
                            Certificate
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* AVAILABLE COURSES */}
          {available.length > 0 && (
            <div>
              <SectionLabel color="#8B7BFF">Available Courses</SectionLabel>
              <h2 className="mt-3 font-serif text-2xl font-semibold text-night sm:text-3xl">
                Unlock more.
              </h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {available.map((c) => (
                  <div
                    key={c.meta.slug}
                    className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-card"
                  >
                    <div className="h-1.5 w-full" style={{ backgroundColor: c.meta.color }} />
                    <div className="flex flex-1 flex-col p-7">
                      <h3 className="font-serif text-xl font-semibold text-night">
                        {c.meta.name}
                      </h3>
                      <p className="mt-2 flex-1 text-sm text-muted">
                        {c.meta.blurb}
                      </p>
                      <div className="mt-6">
                        <BuyButton
                          courseSlug={c.meta.slug}
                          label="Unlock Course — €49"
                          className="btn-gold w-full"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MY CERTIFICATES */}
          <div>
            <SectionLabel color="#8B7BFF">My Certificates</SectionLabel>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-night sm:text-3xl">
              Proof of what you’ve mastered.
            </h2>
            {earned.length === 0 ? (
              <p className="mt-6 text-muted">
                Complete every lesson in a course to earn your certificate.
              </p>
            ) : (
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {earned.map((c) => (
                  <div
                    key={c.meta.slug}
                    className="rounded-2xl border border-night/5 bg-white p-6 shadow-card"
                  >
                    <div className="flex items-center gap-2">
                      {[0.35, 1, 0.35].map((opacity, i) => (
                        <span
                          key={i}
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: c.meta.color, opacity }}
                        />
                      ))}
                    </div>
                    <h3 className="mt-4 font-serif text-lg font-semibold text-night">
                      {c.meta.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      Certificate of completion
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <Link
                        href={`/profile/certificate/${c.meta.slug}`}
                        className="text-sm font-semibold text-violet hover:opacity-80"
                      >
                        View
                      </Link>
                      <a
                        href={`/api/certificate/generate?course=${c.meta.slug}`}
                        className="text-sm font-semibold text-violet hover:opacity-80"
                      >
                        Download PDF
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
