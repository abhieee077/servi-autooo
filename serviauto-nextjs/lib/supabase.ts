import { createClient } from "@supabase/supabase-js";

// ── SERVER-SIDE CLIENT (service role — full access) ──────────
// Only import this in server-side code (API routes, server components)
// NEVER import in client-side components
export function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;

  if (!url || !key) {
    throw new Error("Missing SUPABASE_URL or SUPABASE_SERVICE_KEY environment variables.");
  }

  return createClient(url, key, {
    auth: { persistSession: false },
  });
}

// ── DATABASE TYPES ─────────────────────────────────────────
export type QuoteStatus =
  | "new"
  | "reviewing"
  | "invoiced"
  | "paid"
  | "completed"
  | "cancelled";

export interface Quote {
  id: string;
  created_at: string;
  service: string;
  service_name: string;
  year: number | null;
  make: string | null;
  model: string | null;
  tire_size: string | null;
  tire_tier: string | null;
  photo_url: string | null;
  name: string;
  email: string;
  phone: string;
  mailing_addr: string;
  install_addr: string | null;
  same_addr: boolean;
  preferred_contact: string;
  preferred_time: string;
  notes: string | null;
  status: QuoteStatus;
  stripe_invoice_id: string | null;
  invoice_amount: number | null;
  paid_at: string | null;
}
