// ============================================================
// GOOGLE SHEETS INTEGRATION — TWO METHODS SUPPORTED
// ============================================================
//
// METHOD A — Apps Script Webhook (RECOMMENDED — no keys needed)
//   Set: GOOGLE_SHEETS_WEBHOOK_URL in your .env.local / Vercel
//   Works with any Google account including Workspace orgs
//
// METHOD B — Service Account (if org policy allows key creation)
//   Set: GOOGLE_SHEETS_EMAIL, GOOGLE_SHEETS_KEY, GOOGLE_SHEETS_ID
//
// The code auto-detects which method to use based on which
// env vars are present. Method A takes priority.
// ============================================================

import type { Quote } from "./supabase";

// ── METHOD A: APPS SCRIPT WEBHOOK ────────────────────────────
// No auth, no service account, no keys.
// Just a URL that your Apps Script exposes as a web app.
async function appendViaWebhook(q: Quote): Promise<void> {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL!;
  const installAddr = q.same_addr
    ? q.mailing_addr
    : q.install_addr || q.mailing_addr;

  const payload = {
    secret: process.env.GOOGLE_SHEETS_WEBHOOK_SECRET || "",
    timestamp: new Date(q.created_at).toLocaleString("en-CA", {
      timeZone: "America/Edmonton",
      dateStyle: "medium",
      timeStyle: "short",
    }),
    id: q.id,
    status: q.status,
    service: q.service_name,
    year: q.year ?? "",
    make: q.make ?? "",
    model: q.model ?? "",
    tire_size: q.tire_size ?? "",
    tire_tier: q.tire_tier ?? "",
    name: q.name,
    phone: q.phone,
    email: q.email,
    address: installAddr,
    best_time: q.preferred_time,
    contact_via: q.preferred_contact,
    notes: q.notes ?? "",
  };

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`Apps Script webhook returned ${res.status}`);
  }
}

// ── METHOD B: SERVICE ACCOUNT (original approach) ────────────
async function appendViaServiceAccount(q: Quote): Promise<void> {
  const { google } = await import("googleapis");
  const installAddr = q.same_addr
    ? q.mailing_addr
    : q.install_addr || q.mailing_addr;

  const email = process.env.GOOGLE_SHEETS_EMAIL!;
  const key = process.env.GOOGLE_SHEETS_KEY!.replace(/\\n/g, "\n");
  const sheetId = process.env.GOOGLE_SHEETS_ID!;

  const auth = new google.auth.JWT({
    email, key,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  const sheets = google.sheets({ version: "v4", auth });

  // Ensure header row exists
  try {
    const check = await sheets.spreadsheets.values.get({
      spreadsheetId: sheetId, range: "Leads!A1",
    });
    if (!check.data.values?.[0]?.length) throw new Error("no headers");
  } catch {
    await sheets.spreadsheets.values.update({
      spreadsheetId: sheetId, range: "Leads!A1:P1",
      valueInputOption: "RAW",
      requestBody: { values: [[
        "Timestamp (MST)", "Quote ID", "Status", "Service",
        "Year", "Make", "Model", "Tire Size", "Tire Preference",
        "Customer Name", "Phone", "Email", "Install Address",
        "Best Time", "Contact Via", "Notes",
      ]] },
    });
  }

  await sheets.spreadsheets.values.append({
    spreadsheetId: sheetId, range: "Leads!A:P",
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [[
        new Date(q.created_at).toLocaleString("en-CA", {
          timeZone: "America/Edmonton", dateStyle: "medium", timeStyle: "short",
        }),
        q.id, q.status, q.service_name,
        q.year ?? "", q.make ?? "", q.model ?? "",
        q.tire_size ?? "", q.tire_tier ?? "",
        q.name, q.phone, q.email, installAddr,
        q.preferred_time, q.preferred_contact, q.notes ?? "",
      ]],
    },
  });
}

// ── MAIN EXPORT — auto-picks method based on env vars ────────
export async function appendQuoteToSheet(q: Quote): Promise<void> {
  if (process.env.GOOGLE_SHEETS_WEBHOOK_URL) {
    return appendViaWebhook(q);
  }
  if (process.env.GOOGLE_SHEETS_EMAIL && process.env.GOOGLE_SHEETS_KEY) {
    return appendViaServiceAccount(q);
  }
  // Neither configured — skip silently (sheet logging is optional)
  console.warn("Google Sheets not configured — skipping sheet log.");
}
