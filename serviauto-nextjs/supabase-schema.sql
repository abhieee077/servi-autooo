-- ============================================================
-- SERVI AUTO — SUPABASE DATABASE SCHEMA
-- ============================================================
-- Run this in: Supabase Dashboard → SQL Editor → New Query → Run
-- ============================================================

-- ── QUOTES TABLE ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.quotes (
  id                UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at        TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  
  -- Service
  service           TEXT          NOT NULL,
  service_name      TEXT          NOT NULL,
  
  -- Vehicle
  year              INTEGER,
  make              TEXT,
  model             TEXT,
  tire_size         TEXT,
  tire_tier         TEXT,
  photo_url         TEXT,
  
  -- Customer
  name              TEXT          NOT NULL,
  email             TEXT          NOT NULL,
  phone             TEXT          NOT NULL,
  mailing_addr      TEXT          NOT NULL,
  install_addr      TEXT,
  same_addr         BOOLEAN       NOT NULL DEFAULT TRUE,
  
  -- Preferences
  preferred_contact TEXT          NOT NULL DEFAULT 'phone',
  preferred_time    TEXT          NOT NULL DEFAULT 'asap',
  notes             TEXT,
  
  -- Status tracking
  status            TEXT          NOT NULL DEFAULT 'new'
                    CHECK (status IN ('new','reviewing','invoiced','paid','completed','cancelled')),
  
  -- Stripe
  stripe_invoice_id TEXT,
  invoice_amount    NUMERIC(10,2),
  paid_at           TIMESTAMPTZ
);

-- ── CONTACTS TABLE ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.contacts (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  name        TEXT        NOT NULL,
  email       TEXT        NOT NULL,
  message     TEXT        NOT NULL,
  replied     BOOLEAN     NOT NULL DEFAULT FALSE
);

-- ── ROW LEVEL SECURITY ───────────────────────────────────────
-- Enables RLS so only authenticated users (via service key) can read/write
ALTER TABLE public.quotes   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contacts ENABLE ROW LEVEL SECURITY;

-- Allow the service role (backend API) to do everything
CREATE POLICY "Service role full access on quotes"
  ON public.quotes FOR ALL
  USING (auth.role() = 'service_role')
  WITH CHECK (auth.role() = 'service_role');

CREATE POLICY "Service role full access on contacts"
  ON public.contacts FOR ALL
  USING (auth.role() = 'service_role')
  WITH CHECK (auth.role() = 'service_role');

-- ── INDEXES ──────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_quotes_status     ON public.quotes(status);
CREATE INDEX IF NOT EXISTS idx_quotes_email      ON public.quotes(email);
CREATE INDEX IF NOT EXISTS idx_quotes_created_at ON public.quotes(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contacts_email    ON public.contacts(email);

-- ── VERIFY ────────────────────────────────────────────────────
-- Run this after setup to confirm tables exist:
-- SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';
