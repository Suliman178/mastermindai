// Founder / admin bypass. The admin email lives ONLY in the environment
// (ADMIN_EMAIL), never in code. A matching signed-in user gets full access to
// every course without any purchase. Server-only (ADMIN_EMAIL is not a
// NEXT_PUBLIC variable).
export function isAdmin(email: string | null | undefined): boolean {
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!email || !adminEmail) return false;
  return email.trim().toLowerCase() === adminEmail.trim().toLowerCase();
}
