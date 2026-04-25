import twilio from "twilio";
import type { Quote } from "./supabase";

let twilioClient: ReturnType<typeof twilio> | null = null;

function getTwilio() {
  if (!twilioClient) {
    const sid = process.env.TWILIO_ACCOUNT_SID;
    const token = process.env.TWILIO_AUTH_TOKEN;
    if (!sid || !token) throw new Error("Missing Twilio credentials");
    twilioClient = twilio(sid, token);
  }
  return twilioClient;
}

const ADMIN_PHONE = process.env.ADMIN_PHONE || "+14032912712";

function getTwilioFrom(): string {
  const from = process.env.TWILIO_FROM;
  if (!from) throw new Error("Missing TWILIO_FROM environment variable");
  return from;
}

// ── OWNER SMS ALERT ──────────────────────────────────────────
export async function sendOwnerSMS(q: Quote): Promise<void> {
  const client = getTwilio();
  const FROM = getTwilioFrom();

  await client.messages.create({
    from: FROM,
    to: ADMIN_PHONE,
    body:
`🔴 NEW SERVI AUTO QUOTE
Service: ${q.service_name}
Customer: ${q.name}
Phone: ${q.phone}
Vehicle: ${q.year} ${q.make} ${q.model}
Time pref: ${q.preferred_time}
---
Open Stripe to invoice: https://dashboard.stripe.com/invoices/create`,
  });
}

// ── CUSTOMER CONFIRMATION SMS ────────────────────────────────
export async function sendCustomerSMS(q: Quote): Promise<void> {
  const client = getTwilio();
  const FROM = getTwilioFrom();

  await client.messages.create({
    from: FROM,
    to: q.phone.replace(/\D/g, "").startsWith("1") ? `+${q.phone.replace(/\D/g, "")}` : `+1${q.phone.replace(/\D/g, "")}`,
    body:
`Hi ${q.name.split(" ")[0]}, Servi Auto received your quote for ${q.service_name}. We'll send your invoice within 1 hr. Call/text anytime: (825) 556-0026. – Servi Auto`,
  });
}

// ── REVIEW REQUEST SMS (send 2hrs after job completion) ─────
export async function sendReviewRequestSMS(name: string, phone: string): Promise<void> {
  const client = getTwilio();
  const FROM = getTwilioFrom();
  const reviewLink = "https://g.page/r/REPLACE_WITH_YOUR_GOOGLE_REVIEW_LINK"; // ← Update after GBP setup

  await client.messages.create({
    from: FROM,
    to: phone.replace(/\D/g, "").startsWith("1") ? `+${phone.replace(/\D/g, "")}` : `+1${phone.replace(/\D/g, "")}`,
    body:
`Hi ${name.split(" ")[0]}! Thanks for choosing Servi Auto. If we earned 5 stars, we'd love a quick review — it helps a small Calgary business a lot: ${reviewLink} – Navdeep, Servi Auto`,
  });
}
