import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/supabase";
import { Resend } from "resend";
import { checkRateLimit, getIP } from "@/lib/rate-limit";

const ContactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  // Honeypot
  website_url: z.string().max(0).optional(),
});

export async function POST(req: Request) {
  try {
    // Rate limit: 3 contact messages per IP per hour
    const ip = getIP(req);
    const { allowed } = await checkRateLimit(`contact:${ip}`);
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please email us at info@serviauto.ca." },
        { status: 429 }
      );
    }

    const body = await req.json();

    // Honeypot
    if (body.website_url) {
      return NextResponse.json({ success: true });
    }

    const result = ContactSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: result.error.errors[0].message },
        { status: 400 }
      );
    }

    const { name, email, message } = result.data;

    // Save to Supabase
    const supabase = getSupabaseAdmin();
    await supabase.from("contacts").insert({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      message: message.trim(),
    });

    // Send notification email to owner
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const resend = new Resend(resendKey);
      await resend.emails.send({
        from: "Servi Auto Contact <leads@serviauto.ca>",
        to: process.env.ADMIN_EMAIL || "admin@serviauto.ca",
        reply_to: email,
        subject: `💬 Website message from ${name}`,
        html: `
<div style="font-family:-apple-system,Helvetica,sans-serif;max-width:600px;margin:0 auto;">
  <div style="background:#E40613;padding:24px 32px;text-align:center;color:white;">
    <div style="font-size:11px;letter-spacing:3px;opacity:.85;margin-bottom:4px;">SERVI AUTO</div>
    <div style="font-size:20px;font-weight:800;">New Contact Message</div>
  </div>
  <div style="padding:28px 32px;background:#fff;">
    <table style="width:100%;border-collapse:collapse;font-size:14px;">
      <tr><td style="padding:10px 0;color:#888;width:100px;border-bottom:1px solid #f0f0f0;">From</td><td style="padding:10px 0;border-bottom:1px solid #f0f0f0;font-weight:700;">${name}</td></tr>
      <tr><td style="padding:10px 0;color:#888;border-bottom:1px solid #f0f0f0;">Email</td><td style="padding:10px 0;border-bottom:1px solid #f0f0f0;"><a href="mailto:${email}" style="color:#E40613;">${email}</a></td></tr>
    </table>
    <div style="margin-top:20px;padding:16px;background:#f9f9f9;border-left:4px solid #E40613;">
      <div style="font-size:11px;font-weight:700;letter-spacing:2px;color:#E40613;margin-bottom:8px;">MESSAGE</div>
      <div style="color:#333;line-height:1.6;">${message.replace(/\n/g, "<br>")}</div>
    </div>
    <div style="margin-top:24px;text-align:center;">
      <a href="mailto:${email}" style="display:inline-block;background:#E40613;color:white;padding:14px 28px;border-radius:4px;font-weight:800;font-size:13px;letter-spacing:1px;text-decoration:none;">REPLY TO ${name.split(" ")[0].toUpperCase()} →</a>
    </div>
  </div>
</div>`,
      }).catch((e) => console.error("Contact email failed:", e));
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please email info@serviauto.ca directly." },
      { status: 500 }
    );
  }
}
