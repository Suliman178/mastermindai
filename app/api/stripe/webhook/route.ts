import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { getAdminClient } from "@/lib/supabase-server";
import { sendWelcomeEmail } from "@/lib/email";

// Stripe needs the raw request body to verify the signature — in the App Router
// `await req.text()` provides it. Must run on the Node runtime.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) {
    return NextResponse.json(
      { error: "Webhook not configured." },
      { status: 503 },
    );
  }

  const signature = req.headers.get("stripe-signature");
  const body = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature ?? "", secret);
  } catch (e) {
    console.error("[stripe/webhook] signature verification failed", e);
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const userId = session.metadata?.userId;
    const courseSlug = session.metadata?.courseSlug;

    if (userId && courseSlug) {
      const admin = getAdminClient();
      if (admin) {
        const { error } = await admin.from("purchases").insert({
          user_id: userId,
          course_slug: courseSlug,
          stripe_session_id: session.id,
          stripe_payment_intent:
            typeof session.payment_intent === "string"
              ? session.payment_intent
              : null,
          amount_paid: session.amount_total ?? null,
          currency: session.currency ?? "eur",
          status: "active",
        });
        if (error) console.error("[stripe/webhook] insert purchase", error);
      }

      const email = session.customer_details?.email;
      if (email) await sendWelcomeEmail(email, courseSlug);
    }
  } else if (event.type === "payment_intent.payment_failed") {
    const pi = event.data.object as Stripe.PaymentIntent;
    console.error("[stripe/webhook] payment failed", pi.id);
  }

  return NextResponse.json({ received: true });
}
