import { Resend } from "resend";
import type { Quote } from "./supabase";

let resendClient: Resend | null = null;

function getResend(): Resend {
  if (!resendClient) {
    const key = process.env.RESEND_API_KEY;
    if (!key) throw new Error("Missing RESEND_API_KEY");
    resendClient = new Resend(key);
  }
  return resendClient;
}

const FROM_LEADS  = "Servi Auto Leads <leads@serviauto.ca>";
const FROM_HELLO  = "Servi Auto <hello@serviauto.ca>";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@serviauto.ca";

// ── OWNER ALERT EMAIL ────────────────────────────────────────
export async function sendOwnerAlert(q: Quote): Promise<void> {
  const resend = getResend();
  const installAddr = q.same_addr ? q.mailing_addr : (q.install_addr || q.mailing_addr);

  await resend.emails.send({
    from: FROM_LEADS,
    to: ADMIN_EMAIL,
    subject: `🔴 NEW QUOTE: ${q.service_name} — ${q.name} (${q.phone})`,
    html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f3f3f3;font-family:-apple-system,Helvetica,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#fff;">

    <!-- Header -->
    <div style="background:#E40613;padding:28px 32px;text-align:center;">
      <div style="color:white;font-size:11px;letter-spacing:3px;opacity:0.85;margin-bottom:6px;">SERVI AUTO</div>
      <div style="color:white;font-size:22px;font-weight:800;">New Quote Request</div>
      <div style="color:rgba(255,255,255,0.85);font-size:13px;margin-top:6px;">
        Reply within 1 business hour
      </div>
    </div>

    <!-- Body -->
    <div style="padding:32px;">
      <div style="font-size:18px;font-weight:800;color:#E40613;margin-bottom:20px;">
        ${q.service_name}
      </div>

      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="padding:10px 0;color:#888;width:130px;border-bottom:1px solid #f0f0f0;vertical-align:top;">Customer</td>
            <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;font-weight:700;">${q.name}</td></tr>
        <tr><td style="padding:10px 0;color:#888;border-bottom:1px solid #f0f0f0;">Phone</td>
            <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;"><a href="tel:${q.phone}" style="color:#E40613;font-weight:700;">${q.phone}</a></td></tr>
        <tr><td style="padding:10px 0;color:#888;border-bottom:1px solid #f0f0f0;">Email</td>
            <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;"><a href="mailto:${q.email}" style="color:#E40613;">${q.email}</a></td></tr>
        <tr><td style="padding:10px 0;color:#888;border-bottom:1px solid #f0f0f0;">Vehicle</td>
            <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;">${q.year || ""} ${q.make || ""} ${q.model || ""}</td></tr>
        ${q.tire_size ? `<tr><td style="padding:10px 0;color:#888;border-bottom:1px solid #f0f0f0;">Tire Size</td><td style="padding:10px 0;border-bottom:1px solid #f0f0f0;">${q.tire_size}</td></tr>` : ""}
        ${q.tire_tier ? `<tr><td style="padding:10px 0;color:#888;border-bottom:1px solid #f0f0f0;">Preference</td><td style="padding:10px 0;border-bottom:1px solid #f0f0f0;">${q.tire_tier}</td></tr>` : ""}
        <tr><td style="padding:10px 0;color:#888;border-bottom:1px solid #f0f0f0;">Location</td>
            <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;">${installAddr}</td></tr>
        <tr><td style="padding:10px 0;color:#888;border-bottom:1px solid #f0f0f0;">Best Time</td>
            <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;text-transform:capitalize;">${q.preferred_time}</td></tr>
        <tr><td style="padding:10px 0;color:#888;">Contact via</td>
            <td style="padding:10px 0;text-transform:capitalize;">${q.preferred_contact}</td></tr>
      </table>

      ${q.notes ? `
      <div style="margin-top:20px;padding:16px;background:#fff8f8;border-left:4px solid #E40613;border-radius:0 4px 4px 0;">
        <div style="font-size:11px;font-weight:700;letter-spacing:2px;color:#E40613;margin-bottom:6px;">CUSTOMER NOTES</div>
        <div style="color:#333;font-size:14px;">${q.notes}</div>
      </div>` : ""}

      <!-- CTA -->
      <div style="margin-top:32px;text-align:center;">
        <a href="https://dashboard.stripe.com/invoices/create"
           style="display:inline-block;background:#E40613;color:white;padding:16px 32px;border-radius:4px;font-weight:800;font-size:14px;letter-spacing:1px;text-decoration:none;">
          CREATE STRIPE INVOICE →
        </a>
      </div>

      <div style="margin-top:12px;text-align:center;">
        <a href="tel:${q.phone}" style="color:#E40613;font-size:13px;">Call customer: ${q.phone}</a>
      </div>
    </div>

    <!-- Footer -->
    <div style="background:#f8f8f8;padding:20px 32px;text-align:center;font-size:11px;color:#aaa;border-top:1px solid #eee;">
      Quote ID: ${q.id}<br>
      Submitted: ${new Date(q.created_at).toLocaleString("en-CA", { timeZone: "America/Edmonton", dateStyle: "medium", timeStyle: "short" })} (MST)<br>
      <a href="https://supabase.com" style="color:#aaa;">View in Supabase</a>
    </div>
  </div>
</body>
</html>`,
  });
}

// ── CUSTOMER CONFIRMATION EMAIL ───────────────────────────────
export async function sendCustomerConfirmation(q: Quote): Promise<void> {
  const resend = getResend();

  await resend.emails.send({
    from: FROM_HELLO,
    to: q.email,
    reply_to: "info@serviauto.ca",
    subject: `We got your quote request — Servi Auto`,
    html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f3f3f3;font-family:-apple-system,Helvetica,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#fff;">

    <!-- Header -->
    <div style="background:#0A0A0A;padding:32px;text-align:center;border-bottom:3px solid #E40613;">
      <div style="color:#E40613;font-size:22px;font-weight:900;letter-spacing:2px;">SERVI AUTO</div>
      <div style="color:#888;font-size:10px;letter-spacing:3px;margin-top:4px;">WE KEEP YOU GOING</div>
    </div>

    <!-- Body -->
    <div style="padding:36px 32px;">
      <div style="font-size:22px;font-weight:800;color:#111;margin-bottom:8px;">
        Thanks, ${q.name.split(" ")[0]}! 👋
      </div>
      <div style="font-size:15px;color:#555;margin-bottom:28px;line-height:1.6;">
        We received your request for <strong>${q.service_name}</strong> on your
        <strong>${q.year} ${q.make} ${q.model}</strong>.
        Here's what happens next:
      </div>

      <!-- Steps -->
      <div style="display:flex;flex-direction:column;gap:0;">
        ${[
          ["1", "We review your request", "Usually within 1 business hour."],
          ["2", "You receive a Stripe invoice", "Secure email with exact pricing. No surprises."],
          ["3", "You pay & we come to you", "Pay online or tap-to-pay on arrival. Done."],
        ].map(([num, title, desc]) => `
        <div style="display:flex;gap:16px;padding:16px 0;border-bottom:1px solid #f0f0f0;">
          <div style="width:36px;height:36px;background:#E40613;color:white;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;flex-shrink:0;">${num}</div>
          <div>
            <div style="font-weight:700;color:#111;margin-bottom:2px;">${title}</div>
            <div style="color:#888;font-size:13px;">${desc}</div>
          </div>
        </div>`).join("")}
      </div>

      <!-- Reassurance -->
      <div style="margin-top:28px;padding:16px 20px;background:#fff8f8;border-radius:6px;border:1px solid #fde8e8;">
        <div style="color:#E40613;font-size:13px;font-weight:700;margin-bottom:4px;">💳 You haven't been charged</div>
        <div style="color:#555;font-size:13px;line-height:1.5;">
          Quotes are 100% free. You only pay after reviewing and accepting our invoice.
        </div>
      </div>

      <!-- Contact -->
      <div style="margin-top:28px;text-align:center;color:#888;font-size:13px;">
        Questions? Call or text us anytime.<br>
        <a href="tel:+18255560026" style="color:#E40613;font-weight:700;font-size:16px;display:inline-block;margin-top:8px;">(825) 556-0026</a>
      </div>
    </div>

    <!-- Footer -->
    <div style="background:#0A0A0A;padding:24px 32px;text-align:center;font-size:11px;color:#666;">
      Servi Auto · Calgary, AB · AMVIC Licensed Business<br>
      <a href="mailto:info@serviauto.ca" style="color:#666;">info@serviauto.ca</a>
      &nbsp;·&nbsp;
      <a href="https://www.serviauto.ca" style="color:#666;">www.serviauto.ca</a>
    </div>
  </div>
</body>
</html>`,
  });
}
