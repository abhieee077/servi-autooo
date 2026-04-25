# SERVI AUTO — COMPLETE DEPLOYMENT GUIDE
## Zero-to-Live in Under 2 Hours

---

## OVERVIEW

You have 5 services to set up. Each takes 5–20 minutes.

| Service | Purpose | Cost | Time |
|---|---|---|---|
| Supabase | Database (quotes storage) | Free | 10 min |
| Resend | Email notifications | Free | 15 min |
| Twilio | SMS alerts | ~$2/mo | 10 min |
| Google Sheets | Quote log spreadsheet | Free | 10 min |
| Vercel | Hosting & deployment | Free | 10 min |

---

## STEP 1 — SUPABASE (Database)

1. Go to **supabase.com** → Sign up with your Google account (admin@serviauto.ca)
2. Click **New Project** → Name it "serviauto" → Set a strong database password → Region: **US East** (closest to Canada)
3. Wait ~2 minutes for setup
4. Go to **SQL Editor** → New Query → Paste the entire contents of `supabase-schema.sql` → Click **Run**
5. Go to **Settings → API** → Copy these values into your `.env.local`:
   - `SUPABASE_URL` = Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = anon/public key
   - `SUPABASE_SERVICE_KEY` = service_role key (**keep secret**)

---

## STEP 2 — RESEND (Email Notifications)

1. Go to **resend.com** → Sign up with admin@serviauto.ca
2. Go to **Domains** → **Add Domain** → Enter `serviauto.ca`
3. You'll get 3 DNS records (TXT and CNAME). Add them in your domain registrar or Cloudflare.
4. Click **Verify** (can take 10–30 minutes for DNS to propagate)
5. Go to **API Keys** → Create API Key → Copy into `RESEND_API_KEY`

**Email from addresses you'll use:**
- `leads@serviauto.ca` — owner alert emails
- `hello@serviauto.ca` — customer confirmation emails
- `info@serviauto.ca` — general replies

---

## STEP 3 — TWILIO (SMS Alerts)

1. Go to **twilio.com** → Sign up
2. Go to **Phone Numbers → Manage → Buy a Number**
   - Country: **Canada**
   - Capabilities: **SMS + Voice**
   - Pick a Calgary area code (403 or 587) if available
   - Cost: ~$1.50/month
3. Go to **Account → API Keys & Tokens** → Copy:
   - Account SID → `TWILIO_ACCOUNT_SID`
   - Auth Token → `TWILIO_AUTH_TOKEN`
4. Copy your new phone number → `TWILIO_FROM` (format: +14031234567)
5. Set `ADMIN_PHONE=+14032912712` (your number for alert SMS)

---

## STEP 4 — GOOGLE SHEETS (Quote Log)

1. Go to **console.cloud.google.com** → Sign in with admin@serviauto.ca
2. Create New Project → Name: "Servi Auto Sheets"
3. **Enable APIs**: Search "Google Sheets API" → Enable
4. **Create Service Account**:
   - Go to IAM & Admin → Service Accounts → Create
   - Name: "serviauto-sheets"
   - Click the new account → Keys → Add Key → JSON → Download
5. **From the downloaded JSON**, copy:
   - `client_email` → `GOOGLE_SHEETS_EMAIL`
   - `private_key` → `GOOGLE_SHEETS_KEY` (paste the entire key including `-----BEGIN...-----`)
6. **Create the spreadsheet**:
   - Go to sheets.google.com → New spreadsheet
   - Name it "Servi Auto — Leads"
   - **Share** the sheet with the `client_email` you copied (give Editor access)
   - Copy the Sheet ID from the URL: `docs.google.com/spreadsheets/d/**THIS_PART**/edit`
   - Paste into `GOOGLE_SHEETS_ID`
7. Headers will be added automatically on the first quote submission.

---

## STEP 5 — UPSTASH REDIS (Rate Limiting — recommended)

Prevents spam bots from flooding your quote form.

1. Go to **upstash.com** → Sign up free → Create Database
2. Region: **us-east-1** → Name: "serviauto-ratelimit"
3. Go to database details → REST API → Copy:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`

**If you skip this**, the site still works — it just won't rate-limit form submissions.

---

## STEP 6 — DEPLOY TO VERCEL

### First time setup:

1. **Push to GitHub**:
   ```bash
   cd serviauto-nextjs
   git init
   git add .
   git commit -m "Initial commit — Servi Auto website"
   git remote add origin https://github.com/YOUR_USERNAME/serviauto-website.git
   git push -u origin main
   ```

2. **Connect to Vercel**:
   - Go to **vercel.com** → Sign up with GitHub
   - Click **Add New Project** → Import your GitHub repo
   - Framework: **Next.js** (auto-detected)
   - Click **Deploy**

3. **Add environment variables**:
   - Vercel project → **Settings → Environment Variables**
   - Add every variable from your `.env.local` file
   - Important: mark `SUPABASE_SERVICE_KEY`, `RESEND_API_KEY`, `TWILIO_AUTH_TOKEN`, `GOOGLE_SHEETS_KEY` as **Secret**

4. **Add custom domain**:
   - Vercel project → **Settings → Domains**
   - Add `www.serviauto.ca` → Follow DNS instructions
   - Add `serviauto.ca` → Vercel auto-redirects to www

5. **Redeploy** after adding env vars: Deployments → … → Redeploy

### After each code update:
```bash
git add .
git commit -m "Update: description of change"
git push
# Vercel auto-deploys within ~60 seconds
```

---

## STEP 7 — GOOGLE BUSINESS PROFILE

1. Go to **business.google.com** → Manage now
2. Search your business name "Servi Auto" → Claim or create
3. **Primary category**: Tire Shop
4. **Additional categories**: Auto Repair Shop, Locksmith, Oil Change Service, Roadside Assistance Service
5. **Service area**: 60 km radius around Calgary
6. **Verify** by phone or postcard
7. After verification, go to your GBP listing → **Share → Copy link**
8. Go to Google Maps → search your business → Look in the URL for `maps/place/.../@...` — the CID/Place ID will be in the URL
9. Alternatively use: **developers.google.com/maps/documentation/places/web-service/place-id** to look up your Place ID
10. Add `NEXT_PUBLIC_GBP_PLACE_ID=ChIJ...` to your Vercel env vars

**GBP checklist after setup:**
- [ ] Add photos (exterior, vehicle, tools, work in progress)
- [ ] Write a business description (copy from your About page)
- [ ] Add all services with descriptions and prices
- [ ] Turn on messaging
- [ ] Set exact hours (7am–8pm daily)
- [ ] Add your website: www.serviauto.ca

---

## STEP 8 — GOOGLE ANALYTICS + SEARCH CONSOLE

### Analytics:
1. **analytics.google.com** → Create Account → Create Property
2. Choose "Web" → Enter `www.serviauto.ca`
3. Copy the **Measurement ID** (G-XXXXXXXXXX) → add to `NEXT_PUBLIC_GA_MEASUREMENT_ID`

### Search Console:
1. **search.google.com/search-console** → Add property → `https://www.serviauto.ca`
2. Verify via HTML tag → Copy the content value → add to `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`
3. After site is live, submit your sitemap: `https://www.serviauto.ca/sitemap.xml`

---

## DAILY OWNER WORKFLOW

When you get a new quote:

1. **You receive:** Email at `admin@serviauto.ca` + SMS at `+1 403 291 2712`
2. **Review** the quote details in the email
3. **Create invoice** in Stripe: `dashboard.stripe.com/invoices/create`
   - Customer name + email (from quote email)
   - Add line item: service name + price
   - Set due date: same day or next day
   - Click **Send Invoice**
4. Customer pays online via Stripe link
5. **Complete the job**
6. **Update status** in Supabase: Dashboard → Table Editor → quotes → Edit row → Change `status` to `completed`
7. **Optional**: Send review request SMS (manual for now — see `lib/sms.ts` for the `sendReviewRequestSMS` function)

---

## HOW TO UPDATE THE WEBSITE CONTENT

**Everything customizable lives in `data/index.ts`.**

### Add a new service:
Open `data/index.ts` → scroll to `SERVICES` array → copy the template comment at the bottom → fill in your new service → save → `git push` → live in 60 seconds.

### Change a price:
Open `data/index.ts` → find the service → change the `price` number → save → push.

### Add a new city:
Open `data/index.ts` → scroll to `SERVICE_AREAS` → add a new `{ city, slug, province, description }` object → push.

### Add a blog post:
Open `data/index.ts` → scroll to `BLOG_POSTS` → copy an existing post object → fill in `slug`, `title`, `excerpt`, `date`, `content` → push.

### Add an FAQ:
Open `data/index.ts` → scroll to `FAQS` → find the right category → add `{ q: "Question?", a: "Answer." }` → push.

---

## TESTING CHECKLIST (Before going live)

- [ ] Submit a test quote from the website — check email + SMS received
- [ ] Check Supabase table editor — quote row appeared
- [ ] Check Google Sheet — row appeared
- [ ] Test `/api/health` endpoint returns `{"status":"healthy"}`
- [ ] Check sitemap at `/sitemap.xml`
- [ ] Check robots.txt at `/robots.txt`
- [ ] Verify Google Analytics tracking (Realtime report)
- [ ] Test mobile layout on actual phone
- [ ] Test emergency page phone link dials correctly
- [ ] Verify all three email templates look good (check spam folder too)
- [ ] Search your business on Google Maps — GBP showing correctly

---

## ESTIMATED MONTHLY COSTS (At launch)

| Service | Free Tier | Notes |
|---|---|---|
| Vercel | Free | Up to 100GB bandwidth |
| Supabase | Free | 500MB DB, 50,000 rows |
| Resend | Free | 3,000 emails/month |
| Twilio | Pay-per-use | ~$0.0079/SMS · $1.50/month for number |
| Upstash | Free | 10,000 requests/day |
| Google Sheets | Free | Unlimited |
| **Total** | **~$2–5/month** | Just Twilio SMS costs |

---

## SUPPORT

Questions about this setup? Contact your developer.
Business questions: admin@serviauto.ca | (825) 556-0026
