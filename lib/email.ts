import { Resend } from "resend";
import { getCourse } from "./courses";
import { APP_URL } from "./config";

function getResend(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

const FROM = process.env.RESEND_FROM || "MastermindAI <onboarding@resend.dev>";

const shell = (inner: string) => `
  <div style="font-family:Arial,Helvetica,sans-serif;background:#13101f;padding:40px 0;">
    <div style="max-width:520px;margin:0 auto;background:#1a1530;border-radius:16px;padding:40px;color:#fff;">
      <p style="font-size:22px;font-weight:700;margin:0 0 24px;">Mastermind<span style="color:#d4af6a;">AI</span></p>
      ${inner}
    </div>
  </div>`;

export async function sendWelcomeEmail(to: string, courseSlug: string) {
  const resend = getResend();
  if (!resend) return;
  const course = getCourse(courseSlug);
  const name = course?.name ?? "All Access";
  try {
    await resend.emails.send({
      from: FROM,
      to,
      subject: `You’re in — welcome to ${name}`,
      html: shell(`
        <h1 style="font-size:24px;margin:0 0 16px;">Welcome to ${name}.</h1>
        <p style="color:rgba(255,255,255,0.7);line-height:1.6;">
          Your purchase is confirmed and the course is now unlocked. Jump in whenever
          you’re ready — your progress saves automatically as you go.
        </p>
        <p style="margin:28px 0 0;">
          <a href="${APP_URL}/profile" style="background:#d4af6a;color:#13101f;text-decoration:none;font-weight:600;padding:12px 22px;border-radius:999px;">Go to my courses</a>
        </p>`),
    });
  } catch (e) {
    console.error("[email] welcome failed", e);
  }
}

export async function sendWaitlistConfirmation(to: string) {
  const resend = getResend();
  if (!resend) return;
  try {
    await resend.emails.send({
      from: FROM,
      to,
      subject: "You’re on the MastermindAI waitlist",
      html: shell(`
        <h1 style="font-size:24px;margin:0 0 16px;">You’re on the list.</h1>
        <p style="color:rgba(255,255,255,0.7);line-height:1.6;">
          Thanks for your interest. We’ll email you the moment our next course goes live —
          you’ll be among the first to know.
        </p>`),
    });
  } catch (e) {
    console.error("[email] waitlist failed", e);
  }
}
