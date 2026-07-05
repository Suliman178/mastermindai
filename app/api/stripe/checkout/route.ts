import { NextResponse } from "next/server";
import { getRouteClient } from "@/lib/supabase-server";
import { getUser } from "@/lib/access";
import { getStripe, isPurchaseSlug, priceIdFor } from "@/lib/stripe";
import { APP_URL } from "@/lib/config";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let courseSlug = "";
  try {
    ({ courseSlug } = await req.json());
  } catch {
    /* ignore */
  }

  if (!isPurchaseSlug(courseSlug)) {
    return NextResponse.json({ error: "Unknown course." }, { status: 400 });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      { error: "Payments aren’t available right now. Please try again later." },
      { status: 503 },
    );
  }

  const priceId = priceIdFor(courseSlug);
  if (!priceId) {
    return NextResponse.json(
      { error: "This course isn’t available for purchase yet." },
      { status: 503 },
    );
  }

  const supabase = getRouteClient();
  const user = await getUser(supabase);
  if (!user) {
    return NextResponse.json(
      { error: "Please sign in to continue." },
      { status: 401 },
    );
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [{ price: priceId, quantity: 1 }],
      customer_email: user.email ?? undefined,
      client_reference_id: user.id,
      metadata: { userId: user.id, courseSlug },
      success_url: `${APP_URL}/profile?purchase=success`,
      cancel_url: `${APP_URL}/pricing?purchase=cancelled`,
    });
    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error("[stripe/checkout]", e);
    return NextResponse.json(
      { error: "Could not start checkout. Please try again." },
      { status: 500 },
    );
  }
}
