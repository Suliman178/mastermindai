import type { SupabaseClient, User } from "@supabase/supabase-js";

// All helpers are defensive: any failure (not configured, network, RLS) resolves
// to the safe default (logged-out / no access / no progress).

export async function getUser(
  supabase: SupabaseClient | null,
): Promise<User | null> {
  if (!supabase) return null;
  try {
    const { data } = await supabase.auth.getUser();
    return data.user ?? null;
  } catch {
    return null;
  }
}

export async function getPurchasedSlugs(
  supabase: SupabaseClient | null,
  userId: string | null | undefined,
): Promise<string[]> {
  if (!supabase || !userId) return [];
  try {
    const { data } = await supabase
      .from("purchases")
      .select("course_slug")
      .eq("user_id", userId)
      .eq("status", "active");
    return (data ?? []).map((r) => r.course_slug as string);
  } catch {
    return [];
  }
}

/** All-access unlocks every course. */
export function hasAccess(purchased: string[], courseSlug: string): boolean {
  return purchased.includes("all-access") || purchased.includes(courseSlug);
}

export async function getCompletedLessons(
  supabase: SupabaseClient | null,
  userId: string | null | undefined,
  courseSlug: string,
): Promise<string[]> {
  if (!supabase || !userId) return [];
  try {
    const { data } = await supabase
      .from("lesson_progress")
      .select("lesson_slug")
      .eq("user_id", userId)
      .eq("course_slug", courseSlug);
    return (data ?? []).map((r) => r.lesson_slug as string);
  } catch {
    return [];
  }
}

export interface CertificateRow {
  course_slug: string;
  certificate_url: string | null;
  issued_at: string;
}

export async function getCertificates(
  supabase: SupabaseClient | null,
  userId: string | null | undefined,
): Promise<CertificateRow[]> {
  if (!supabase || !userId) return [];
  try {
    const { data } = await supabase
      .from("certificates")
      .select("course_slug, certificate_url, issued_at")
      .eq("user_id", userId);
    return (data ?? []) as CertificateRow[];
  } catch {
    return [];
  }
}
