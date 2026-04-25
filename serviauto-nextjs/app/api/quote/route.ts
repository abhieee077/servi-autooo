import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/supabase";
import { sendOwnerAlert, sendCustomerConfirmation } from "@/lib/email";
import { sendOwnerSMS, sendCustomerSMS } from "@/lib/sms";
import { appendQuoteToSheet } from "@/lib/sheets";
import { checkRateLimit, getIP } from "@/lib/rate-limit";

// ── Input validation schema ───────────────────────────────────
const QuoteSchema = z.object({
  service: z.string().min(1, "Service is required"),
  serviceName: z.string().min(1),
  year: z.string().optional(),
  make: z.string().optional(),
  model: z.string().optional(),
  tireSize: z.string().optional(),
  tireTier: z.string().optional(),
  photoUrl: z.string().url().optional().or(z.literal("")),
  name: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  mailingAddr: z.string().min(5, "Address is required"),
  sameAddr: z.boolean(),
  installAddr: z.string().optional(),
  preferredContact: z.enum(["phone", "text", "email"]),
  preferredTime: z.enum(["asap", "morning", "afternoon", "evening", "weekend"]),
  notes: z.string().max(1000).optional(),
  // Honeypot — bots fill this, humans don't
  website_url: z.string().max(0).optional(),
});

export async function POST(req: Request) {
  try {
    // ── 1. Rate limiting ────────────────────────────────────
    const ip = getIP(req);
    const { allowed, remaining } = await checkRateLimit(ip);

    if (!allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please call us at (825) 556-0026." },
        { status: 429, headers: { "X-RateLimit-Remaining": "0" } }
      );
    }

    // ── 2. Parse & validate ─────────────────────────────────
    const body = await req.json();

    // Honeypot check — if bot filled the hidden field, silently succeed
    // (don't tell bots they were caught)
    if (body.website_url) {
      return NextResponse.json({ success: true });
    }

    const result = QuoteSchema.safeParse(body);
    if (!result.success) {
      const firstError = result.error.errors[0];
      return NextResponse.json(
        { error: firstError.message },
        { status: 400 }
      );
    }

    const data = result.data;

    // Validate: if not same address, install address is required
    if (!data.sameAddr && !data.installAddr?.trim()) {
      return NextResponse.json(
        { error: "Installation address is required when different from mailing address." },
        { status: 400 }
      );
    }

    // ── 3. Save to Supabase ─────────────────────────────────
    const supabase = getSupabaseAdmin();

    const { data: quote, error: dbError } = await supabase
      .from("quotes")
      .insert({
        service: data.service,
        service_name: data.serviceName,
        year: data.year ? parseInt(data.year) : null,
        make: data.make || null,
        model: data.model || null,
        tire_size: data.tireSize || null,
        tire_tier: data.tireTier || null,
        photo_url: data.photoUrl || null,
        name: data.name.trim(),
        email: data.email.toLowerCase().trim(),
        phone: data.phone.trim(),
        mailing_addr: data.mailingAddr.trim(),
        install_addr: data.installAddr?.trim() || null,
        same_addr: data.sameAddr,
        preferred_contact: data.preferredContact,
        preferred_time: data.preferredTime,
        notes: data.notes?.trim() || null,
        status: "new",
      })
      .select()
      .single();

    if (dbError) {
      console.error("Supabase error:", dbError);
      throw new Error("Database save failed");
    }

    // ── 4. Fire notifications in parallel (don't await — fast response) ──
    const notifications = [
      sendOwnerAlert(quote).catch((e) => console.error("Owner email failed:", e)),
      sendOwnerSMS(quote).catch((e) => console.error("Owner SMS failed:", e)),
      sendCustomerConfirmation(quote).catch((e) => console.error("Customer email failed:", e)),
      sendCustomerSMS(quote).catch((e) => console.error("Customer SMS failed:", e)),
      appendQuoteToSheet(quote).catch((e) => console.error("Sheets append failed:", e)),
    ];

    // Wait for notifications but don't fail the request if they fail
    await Promise.allSettled(notifications);

    return NextResponse.json(
      { success: true, id: quote.id },
      {
        status: 201,
        headers: {
          "X-RateLimit-Remaining": remaining.toString(),
        },
      }
    );
  } catch (err: any) {
    console.error("Quote API error:", err);
    return NextResponse.json(
      {
        error:
          "Something went wrong on our end. Please call us at (825) 556-0026 and we'll help immediately.",
      },
      { status: 500 }
    );
  }
}

// Health check — GET /api/quote returns 200
export async function GET() {
  return NextResponse.json({ ok: true, service: "quote-api" });
}
