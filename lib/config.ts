// Centralized "is this service wired up?" flags. Safe to import from both
// server and client (only reads NEXT_PUBLIC_* which are inlined at build time).
// When a service isn't configured, the app degrades gracefully instead of crashing.

export const supabaseConfigured =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const stripePublishableConfigured =
  !!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;

export const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") || "http://localhost:3000";

// Price in cents per course / bundle (display + Stripe amounts are kept in sync
// via Stripe Price objects; these are used only for UI copy).
export const COURSE_PRICE_EUR = 49;
export const ALL_ACCESS_PRICE_EUR = 149;
