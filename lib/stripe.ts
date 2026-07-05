import Stripe from "stripe";

// Lazy server-side Stripe client. Returns null when no secret key is set so
// routes can respond with a friendly "payments not configured" message instead
// of crashing the build.
export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  return new Stripe(key);
}

export type PurchaseSlug =
  | "chatgpt"
  | "claude"
  | "midjourney"
  | "gemini"
  | "ai-video"
  | "grok"
  | "perplexity"
  | "openweight"
  | "replit"
  | "lovable"
  | "cursor"
  | "foundations"
  | "operator"
  | "all-access";

// A course with no Stripe Price env set simply isn't purchasable yet — the
// checkout route reports "payments not configured" instead of crashing.
const PRICE_ENV: Record<PurchaseSlug, string> = {
  chatgpt: "STRIPE_PRICE_CHATGPT",
  claude: "STRIPE_PRICE_CLAUDE",
  midjourney: "STRIPE_PRICE_MIDJOURNEY",
  gemini: "STRIPE_PRICE_GEMINI",
  "ai-video": "STRIPE_PRICE_AI_VIDEO",
  grok: "STRIPE_PRICE_GROK",
  perplexity: "STRIPE_PRICE_PERPLEXITY",
  openweight: "STRIPE_PRICE_OPENWEIGHT",
  replit: "STRIPE_PRICE_REPLIT",
  lovable: "STRIPE_PRICE_LOVABLE",
  cursor: "STRIPE_PRICE_CURSOR",
  foundations: "STRIPE_PRICE_FOUNDATIONS",
  operator: "STRIPE_PRICE_OPERATOR",
  "all-access": "STRIPE_PRICE_ALL_ACCESS",
};

export function isPurchaseSlug(slug: string): slug is PurchaseSlug {
  return slug in PRICE_ENV;
}

export function priceIdFor(slug: PurchaseSlug): string | undefined {
  return process.env[PRICE_ENV[slug]];
}
