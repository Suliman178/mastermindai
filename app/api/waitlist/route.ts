import { NextResponse } from "next/server";
import { sendWaitlistConfirmation } from "@/lib/email";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Collects "notify me when new courses launch" emails (no payment involved).
export async function POST(req: Request) {
  let email = "";
  try {
    ({ email = "" } = await req.json());
  } catch {
    /* ignore */
  }
  email = email.trim();

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  // Fire-and-forget confirmation. No-op if Resend isn't configured.
  await sendWaitlistConfirmation(email);
  console.log(`[waitlist] ${email}`);

  return NextResponse.json({ ok: true });
}
