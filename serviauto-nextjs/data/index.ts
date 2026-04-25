// ============================================================
// SERVI AUTO — MASTER DATA FILE
// ============================================================
// This is the ONLY file you need to edit to:
//   - Add / remove / update services and prices
//   - Update contact info, hours, service areas
//   - Add FAQ entries
//   - Add blog posts
//   - Add tire brands
//   - Add testimonials
//
// Every change here automatically updates the entire website.
// ============================================================

// ── BUSINESS INFO ──────────────────────────────────────────
export const BUSINESS = {
  name: "Servi Auto",
  tagline: "We Keep You Going",
  legalName: "Servi Auto",
  phone: "+18255560026",
  phoneDisplay: "(825) 556-0026",
  email: "info@serviauto.ca",
  adminEmail: "admin@serviauto.ca",
  address: {
    street: "3545 32 Ave NE",
    city: "Calgary",
    province: "Alberta",
    provinceShort: "AB",
    postalCode: "T1Y 6M6",
    country: "Canada",
  },
  website: "https://www.serviauto.ca",
  domain: "serviauto.ca",
  hours: "Daily 7:00 AM – 8:00 PM",
  hoursEmergency: "Emergency roadside by call",
  gstNumber: "722126562RT0001",
  amvicLicense: "Licensed",
  founded: "2025",
  social: {
    instagram: "https://instagram.com/serviauto",   // ← Update with real handle
    facebook: "https://facebook.com/serviauto",     // ← Update with real page URL
    google: "https://g.page/serviauto",             // ← Update after GBP is live
  },
  // Google Business Profile — paste your Place ID from Google Maps here
  googlePlaceId: "",                                 // ← e.g. "ChIJN1t_tDeuEmsRUsoyG83frY4"
  // Google Analytics Measurement ID (from GA4 dashboard)
  googleAnalyticsId: "",                             // ← e.g. "G-XXXXXXXXXX"
  // Google Search Console verification meta tag content
  googleSiteVerification: "",                        // ← e.g. "abcdefghijklmnop"
  // Stripe public key (safe to expose client-side)
  stripePublicKey: "",                               // ← e.g. "pk_live_xxxxx"
};

// ── SERVICE AREAS ───────────────────────────────────────────
// ADD A NEW CITY: just add a new object to this array.
export const SERVICE_AREAS = [
  {
    city: "Calgary",
    slug: "calgary",
    province: "AB",
    isMain: true,
    description: "Our home base. We cover all quadrants of Calgary — NW, NE, SW, SE — including neighbourhoods like Brentwood, Marlborough, Signal Hill, Shawnessy, and Forest Lawn.",
  },
  {
    city: "Airdrie",
    slug: "airdrie",
    province: "AB",
    description: "Serving all of Airdrie, AB with mobile tire, locksmith, and oil change services.",
  },
  {
    city: "Cochrane",
    slug: "cochrane",
    province: "AB",
    description: "Mobile auto service in Cochrane and surrounding Rocky View County areas.",
  },
  {
    city: "Chestermere",
    slug: "chestermere",
    province: "AB",
    description: "Fast mobile service to Chestermere, including Westmere and Rainbow Falls areas.",
  },
  {
    city: "Okotoks",
    slug: "okotoks",
    province: "AB",
    description: "Serving Okotoks and the Foothills County corridor south of Calgary.",
  },
  {
    city: "Strathmore",
    slug: "strathmore",
    province: "AB",
    description: "Mobile tire and auto service to Strathmore, AB and surrounding Wheatland County.",
  },
  {
    city: "Crossfield",
    slug: "crossfield",
    province: "AB",
    description: "Mobile auto service to Crossfield and nearby Mountain View County.",
  },
  {
    city: "Langdon",
    slug: "langdon",
    province: "AB",
    description: "Serving Langdon and the Rocky View County communities east of Calgary.",
  },
  {
    city: "High River",
    slug: "high-river",
    province: "AB",
    description: "Mobile service to High River and the Foothills region south of Calgary.",
  },
];

// ── SERVICES ─────────────────────────────────────────────────
// ADD A NEW SERVICE: copy any existing service object and paste
// it at the end of the correct category, change the fields.
// The service will automatically appear on the services page,
// in the quote form dropdown, and in the footer.
export const SERVICES = [
  // ── TIRE SERVICES ──
  {
    id: "tire-swap-rims",
    category: "Tire",
    name: "Tire Swap on Rims",
    shortName: "Tire Swap",
    price: 80,
    currency: "CAD",
    priceNote: "set of 4",
    description:
      "Seasonal tire swaps performed at your location. We remove and install your mounted tire sets efficiently to prepare your vehicle for changing road conditions.",
    shortDesc: "Seasonal swap of already-mounted tire sets.",
    features: [
      "Summer ↔ Winter swap",
      "At your home, work, or roadside",
      "Fast & efficient",
      "All makes & models",
    ],
    icon: "CircleDot",
    popular: true,
    available: true,
  },
  {
    id: "full-changeover-balance",
    category: "Tire",
    name: "Full Changeover + Balance",
    shortName: "Changeover + Balance",
    price: 180,
    currency: "CAD",
    priceNote: "set of 4",
    description:
      "Full tire changeover service where tires are removed from the rims and replaced with another set. Includes professional installation using commercial tire equipment, mounting, balancing, torque & safety check.",
    shortDesc: "Mount & balance a set of 4 tires. Torque & safety check included.",
    features: [
      "Mount & balance set of 4",
      "Commercial tire equipment",
      "Torque & safety check",
      "Install new or seasonal tires",
    ],
    icon: "Gauge",
    popular: true,
    available: true,
  },
  {
    id: "single-tire-changeover",
    category: "Tire",
    name: "Single Tire Changeover",
    shortName: "Single Tire",
    price: 50,
    currency: "CAD",
    priceNote: "per tire",
    description:
      "Replacement or changeover of a single tire when only one tire requires service. Ideal for damaged tires or when installing a new replacement tire.",
    shortDesc: "One-off changeover when a single tire needs service.",
    features: [
      "Single tire service",
      "All rim types",
      "Quick turnaround",
      "We come to you",
    ],
    icon: "CircleDot",
    popular: false,
    available: true,
  },
  {
    id: "4-tire-balance",
    category: "Tire",
    name: "4-Tire Precision Balance",
    shortName: "Tire Balance",
    price: 100,
    currency: "CAD",
    priceNote: "set of 4",
    description:
      "Precision balancing for all four tires using professional equipment. Proper balancing reduces vibration, improves driving comfort, and extends tire life.",
    shortDesc: "Professional precision balancing, reduces vibration.",
    features: [
      "Professional equipment",
      "Reduces vibration",
      "Extends tire life",
      "Improves comfort",
    ],
    icon: "Gauge",
    popular: false,
    available: true,
  },
  {
    id: "tire-repair",
    category: "Tire",
    name: "Tire Repair",
    shortName: "Tire Repair",
    price: 60,
    currency: "CAD",
    priceNote: "per tire",
    description:
      "Efficient repair of punctured tires when safely repairable. Our technicians inspect the damage and apply industry-standard plug or patch repairs to restore tire performance and safety.",
    shortDesc: "Plug or patch repair for punctured tires.",
    features: [
      "Damage inspection",
      "Industry-standard plug or patch",
      "Restores performance",
      "Safety check included",
    ],
    icon: "Wrench",
    popular: false,
    available: true,
  },
  {
    id: "tpms-install",
    category: "Tire",
    name: "TPMS Install + Program",
    shortName: "TPMS Install",
    price: 65,
    currency: "CAD",
    priceNote: "/sensor + parts",
    description:
      "Installation and programming of Tire Pressure Monitoring Sensors (TPMS). We ensure proper sensor integration with your vehicle so you receive accurate tire pressure readings.",
    shortDesc: "Install & program TPMS sensors — accurate readings guaranteed.",
    features: [
      "All sensor brands",
      "Programmed to your vehicle",
      "Accurate pressure readings",
      "We come to you",
    ],
    icon: "Gauge",
    popular: false,
    available: true,
  },

  // ── LOCKSMITH SERVICES ──
  {
    id: "key-fob-duplication",
    category: "Locksmith",
    name: "Key & Fob Duplication",
    shortName: "Key Duplication",
    price: 150,
    currency: "CAD",
    priceNote: "",
    description:
      "Duplicate and program additional keys and fobs for most vehicle makes and models, ensuring reliable backup access to your vehicle.",
    shortDesc: "Spare keys and fobs cut & programmed for most makes.",
    features: [
      "All makes & models",
      "Cut & programmed on-site",
      "Smart keys & remotes",
      "Satisfaction guaranteed",
    ],
    icon: "Key",
    popular: true,
    available: true,
  },
  {
    id: "key-fob-generation",
    category: "Locksmith",
    name: "Key & Fob Generation",
    shortName: "Key Generation",
    price: 250,
    currency: "CAD",
    priceNote: "",
    description:
      "Complete replacement for lost or missing vehicle keys. We generate and program new keys and smart fobs directly to your vehicle's system, restoring full functionality including ignition start and remote features.",
    shortDesc: "Full replacement when keys are lost. Ignition + remote restored.",
    features: [
      "Lost key replacement",
      "Ignition programming",
      "Remote functions restored",
      "On-site service",
    ],
    icon: "Key",
    popular: false,
    available: true,
  },
  {
    id: "car-lockout",
    category: "Locksmith",
    name: "Vehicle Lockout Service",
    shortName: "Lockout",
    price: 40,
    currency: "CAD",
    priceNote: "",
    description:
      "Fast and damage-free vehicle lockout assistance. Our technicians use professional automotive tools and techniques to safely bypass vehicle locking systems and regain access to your car without harming the door, lock, or electronics.",
    shortDesc: "Damage-free entry when you're locked out.",
    features: [
      "Damage-free entry",
      "Professional tools",
      "All vehicle types",
      "Fast response",
    ],
    icon: "ShieldCheck",
    popular: true,
    available: true,
  },

  // ── OIL CHANGE ──
  {
    id: "oil-change",
    category: "Oil",
    name: "Mobile Oil Change",
    shortName: "Oil Change",
    price: 90,
    currency: "CAD",
    priceNote: "from — up to 5 qts",
    description:
      "Professional oil change service at your home, work, or anywhere convenient. Full synthetic oil, up to 5 quarts, brand new high-quality oil filter. CARFAX-reported for your vehicle history.",
    shortDesc: "Full synthetic, new filter, Carfax reported. At your location.",
    features: [
      "Full synthetic oil",
      "Up to 5 quarts included",
      "New oil filter",
      "Carfax reported",
      "No waiting room",
    ],
    icon: "Droplet",
    popular: true,
    available: true,
  },

  // ── ROADSIDE ──
  {
    id: "battery-boost-fuel",
    category: "Roadside",
    name: "Battery Boost / Fuel Delivery",
    shortName: "Battery Boost",
    price: 60,
    currency: "CAD",
    priceNote: "from",
    description:
      "Dead battery? Out of gas? We'll get you back on the road quickly and hassle-free. Mobile technicians provide quick battery boosting and fuel delivery services.",
    shortDesc: "Dead battery or out of gas — fast help, anywhere.",
    features: [
      "Dead battery boost",
      "Fuel delivery",
      "Quick response",
      "Anywhere in service area",
    ],
    icon: "BatteryCharging",
    popular: true,
    available: true,
  },
  {
    id: "battery-replacement",
    category: "Roadside",
    name: "Battery Replacement",
    shortName: "Battery Replacement",
    price: 80,
    currency: "CAD",
    priceNote: "+ battery cost",
    description:
      "On-site battery replacement for most vehicle types. We supply and install high-quality batteries and ensure proper installation, testing, and system reset where required.",
    shortDesc: "Supply & install high-quality battery. Testing & system reset included.",
    features: [
      "High-quality batteries",
      "Professional installation",
      "Testing included",
      "System reset",
    ],
    icon: "BatteryCharging",
    popular: false,
    available: true,
  },
  {
    id: "battery-diagnostic",
    category: "Roadside",
    name: "Battery Diagnostic",
    shortName: "Battery Diagnostic",
    price: 30,
    currency: "CAD",
    priceNote: "",
    description:
      "Professional battery diagnostics and maintenance. We inspect battery health, test charging systems, and ensure your vehicle's electrical system is operating properly.",
    shortDesc: "Battery health check, charging system test.",
    features: [
      "Battery health inspection",
      "Charging system test",
      "Electrical check",
      "Written report",
    ],
    icon: "Zap",
    popular: false,
    available: true,
  },
  {
    id: "flat-tire-roadside",
    category: "Roadside",
    name: "Flat Tire Repair (Roadside)",
    shortName: "Flat Tire",
    price: 80,
    currency: "CAD",
    priceNote: "",
    description:
      "Fast and reliable flat tire repair to get you rolling again — without the wait. Roadside plug or patch, or spare installation.",
    shortDesc: "Roadside flat fix — no tow truck, no waiting room.",
    features: [
      "Plug or patch repair",
      "Spare installation",
      "Fast dispatch",
      "All vehicle types",
    ],
    icon: "AlertTriangle",
    popular: true,
    available: true,
  },

  // ── TO ADD A NEW SERVICE IN THE FUTURE ──
  // Copy this template, fill in the fields, set available: true
  // {
  //   id: "your-service-id",           // unique slug, no spaces
  //   category: "Tire",                // "Tire" | "Locksmith" | "Oil" | "Roadside" | "New Category"
  //   name: "Your Service Name",
  //   shortName: "Short Name",
  //   price: 99,                       // number only
  //   currency: "CAD",
  //   priceNote: "from",               // e.g. "from", "/tire", "+ parts", ""
  //   description: "Full description for the services page.",
  //   shortDesc: "One-line teaser.",
  //   features: ["Feature 1", "Feature 2", "Feature 3"],
  //   icon: "Wrench",                  // any lucide-react icon name
  //   popular: false,
  //   available: true,                 // false = hidden from website
  // },
];

// ── TIRE BRANDS ─────────────────────────────────────────────
// ADD A BRAND: just add to this array.
export const TIRE_BRANDS = [
  "Michelin", "Bridgestone", "Goodyear", "Continental", "Pirelli",
  "Hankook", "Toyo", "Yokohama", "Dunlop", "Firestone",
  "Kumho", "Nexen", "Cooper", "Falken", "General Tire",
  "Uniroyal", "Hercules", "Ironman", "Kelly", "Laufenn",
  "Westlake", "Rovelo", "Replika", "Envy Wheels",
];

// ── FAQs ─────────────────────────────────────────────────────
// ADD A FAQ: add a new { q, a } object inside any category.
// ADD A CATEGORY: add a new { cat, items: [] } object.
export const FAQS = [
  {
    cat: "General",
    items: [
      {
        q: "What areas do you service?",
        a: "We serve Calgary and surrounding communities including Airdrie, Cochrane, Chestermere, Okotoks, Strathmore, Crossfield, Langdon, and High River. Outside the list? Call us — we often make it work.",
      },
      {
        q: "What vehicle types do you work on?",
        a: "Passenger cars, SUVs, crossovers, light trucks, and most vans. For heavy-duty commercial or oversized vehicles, call ahead so we can confirm.",
      },
      {
        q: "What are your hours?",
        a: "Standard service hours are 7 AM – 8 PM, seven days a week. Emergency roadside calls are handled outside those hours on a case-by-case basis.",
      },
      {
        q: "Are you AMVIC licensed?",
        a: "Yes. Servi Auto is a fully licensed AMVIC business in Alberta. We comply with all Alberta automotive service regulations.",
      },
    ],
  },
  {
    cat: "Payments",
    items: [
      {
        q: "How does payment work?",
        a: "It's a 3-step process: (1) Submit a quote request — no charge. (2) We review and send a secure Stripe invoice to your email. (3) Pay online before service, or tap-to-pay on our mobile card reader when we arrive.",
      },
      {
        q: "Are quotes really free?",
        a: "Yes. Quotes are 100% free. You only pay once you've accepted a formal invoice.",
      },
      {
        q: "What cards do you accept?",
        a: "We accept all major credit and debit cards via Stripe online or our Stripe card reader on-site. We also accept e-Transfer.",
      },
      {
        q: "What's your cancellation policy?",
        a: "Cancel or reschedule up to 24 hours before your booked time, no questions asked. Same-day cancellations may incur a trip fee depending on dispatch status.",
      },
    ],
  },
  {
    cat: "New Tires",
    items: [
      {
        q: "Do you keep tires in stock?",
        a: "We order tires per appointment from our supplier network. That way you get exactly the size, brand, and tier you want — no 'here's what we have' compromises.",
      },
      {
        q: "How long does a tire order take?",
        a: "Most popular sizes arrive within 24–72 hours. Specialty or performance sizes may take longer; we'll confirm timing when quoting.",
      },
      {
        q: "Can I supply my own tires?",
        a: "Absolutely. We install customer-supplied tires at a flat service fee per wheel. Just let us know in your quote request.",
      },
      {
        q: "Do you report service to Carfax?",
        a: "Yes. Every oil change and tire service we perform is reported to Carfax Canada, protecting your vehicle's history and resale value.",
      },
    ],
  },
  {
    cat: "Roadside",
    items: [
      {
        q: "How fast can you respond to a roadside emergency?",
        a: "During business hours, typical dispatch is within 30–60 minutes inside Calgary. Outlying areas may take longer. Call us directly for emergency response.",
      },
      {
        q: "Do I need to pay upfront for emergency service?",
        a: "Yes. Emergency dispatch requires payment before we roll. You'll receive a secure Stripe invoice via text/email within minutes of your call.",
      },
      {
        q: "What if my vehicle can't be fixed on-site?",
        a: "We'll diagnose the problem, give you honest options, and help coordinate a tow if it's beyond a mobile fix. You only pay for the trip & diagnostic.",
      },
    ],
  },
];

// ── TESTIMONIALS ─────────────────────────────────────────────
// ADD A TESTIMONIAL: add a new object to this array.
export const TESTIMONIALS = [
  {
    name: "Sarah K.",
    city: "NW Calgary",
    stars: 5,
    service: "Flat Tire Repair",
    text: "Flat in the Costco parking lot with two kids in the back. Servi Auto was there in 40 minutes and had me rolling again. Absolute lifesavers.",
  },
  {
    name: "Marcus T.",
    city: "Airdrie",
    stars: 5,
    service: "Tire Swap",
    text: "Winter tire swap at my office during a lunch break. Priced fair, no upsell, clean work. Best auto service experience I've ever had.",
  },
  {
    name: "Priya R.",
    city: "Cochrane",
    stars: 5,
    service: "Key Duplication",
    text: "Lost my car key on a Sunday. They duplicated and programmed a new fob in my driveway the same afternoon. Saved me a tow plus dealership fees.",
  },
  {
    name: "James O.",
    city: "SE Calgary",
    stars: 5,
    service: "Oil Change",
    text: "First time trying a mobile oil change and I'll never go back to a shop. They showed up on time, were done in 25 minutes, and the Carfax report came the same day.",
  },
];

// ── BLOG POSTS ───────────────────────────────────────────────
// ADD A BLOG POST: add a new object to this array.
// Use MarkDown in the `content` field for formatting.
export const BLOG_POSTS = [
  {
    slug: "when-to-swap-winter-tires-calgary-2026",
    title: "When to Put On Winter Tires in Calgary — 2026 Guide",
    excerpt:
      "Alberta law doesn't mandate winter tires, but Calgary's freeze-thaw cycles make them critical. Here's exactly when to swap, and why mobile service makes it easier than ever.",
    date: "2026-04-01",
    author: "Servi Auto",
    category: "Tires",
    readTime: "4 min",
    metaTitle: "When to Put On Winter Tires in Calgary 2026 | Servi Auto",
    metaDescription:
      "Calgary drivers: here's the exact date to swap to winter tires in 2026, why it matters, and how mobile tire service makes it happen at your driveway.",
    content: `
## The Short Answer: Before October 15

Calgary winters can arrive suddenly. Environment Canada data shows the first significant snowfall in Calgary typically lands between mid-October and early November. The rule of thumb most tire professionals use: **swap when the forecast shows consistent overnight lows of +7°C or below** — that's the temperature at which all-season rubber starts losing grip.

For 2026, most tire pros in Alberta are recommending an **October 1–15 window** for winter tire installation.

## Why Winter Tires Actually Matter in Calgary

All-season tires are a compromise. They work in mild conditions but their rubber compound hardens in cold temperatures, reducing grip by up to 40%. Winter tires use a silica-based compound that stays flexible down to -40°C — which Calgary absolutely hits.

Key stats:
- Winter tires reduce stopping distances by up to **25%** on snow and ice
- At -20°C, all-seasons behave like hockey pucks compared to winter rubber
- Alberta's black ice risk peaks in November and March (freeze-thaw cycle)

## What About All-Season Tires?

Tires marketed as "all-season" are designed for rain and mild winter conditions. They are **not** designed for sustained sub-zero driving. If you drive in Calgary between October and April, a dedicated winter tire set is the safest choice.

## Spring Swap: When to Switch Back

Most Calgary tire shops recommend **April 1–15** for the swap back to summer/all-seasons. Watch for a sustained forecast of overnight lows above +7°C. Leaving winter tires on through summer accelerates wear significantly.

## How Mobile Tire Service Makes Swapping Easy

The traditional tire swap means:
- Booking a shop weeks in advance
- Dropping your car off
- Arranging alternate transport
- Picking it up later

With Servi Auto, you book a quote, we send you a Stripe invoice, and we swap your tires **at your home or office** — no shop visit required. Most seasonal swaps take under 45 minutes.

[Request a quote for your tire swap →](/request-a-quote)
    `,
  },
  {
    slug: "mobile-vs-shop-oil-change-calgary",
    title: "Mobile Oil Change vs. Shop: What's Actually Better for Calgary Drivers?",
    excerpt:
      "A straight comparison of mobile oil change service vs. a traditional shop — cost, convenience, quality, and Carfax reporting. Which one wins?",
    date: "2026-04-10",
    author: "Servi Auto",
    category: "Oil Change",
    readTime: "3 min",
    metaTitle: "Mobile Oil Change vs Shop — Calgary | Servi Auto",
    metaDescription:
      "Comparing mobile oil change service vs. traditional shops in Calgary. Costs, convenience, quality, Carfax reporting — find out which is better for you.",
    content: `
## The Core Difference

At a traditional shop, your car comes to the equipment. With mobile service, the equipment comes to your car. That shift in logistics has real consequences for your time, your schedule, and your wallet.

## Time

| | Traditional Shop | Servi Auto Mobile |
|---|---|---|
| Scheduling lead time | Same-day to 3 days | Same-day to 24 hours |
| Drive time to shop | 10–30 min each way | Zero |
| Waiting time | 45–90 min | Zero (you do your thing) |
| Drive time home | 10–30 min each way | Zero |
| **Total time cost** | **1.5–3 hours** | **~25 minutes of your attention** |

## Quality

Mobile oil changes use the **same full-synthetic oil, same filter brands, and same drain/fill procedures** as a shop. The difference is location, not quality.

Servi Auto uses premium full synthetic oil and reports every service to **Carfax Canada** — the same reporting done by major shop chains. Your vehicle history stays complete.

## Cost

Shop oil changes for a modern vehicle with synthetic oil typically run **$90–$130** in Calgary. Servi Auto starts at **$90** — in the same range, with the shop visiting you instead of the other way around.

## Is Mobile Right for Everyone?

Mobile service works for passenger cars, SUVs, crossovers, and most light trucks. Vehicles with underbody modifications or unusual drain configurations may require a shop lift. If you're unsure, just ask us in the quote form and we'll confirm.

[Request a mobile oil change quote →](/request-a-quote)
    `,
  },
  {
    slug: "locked-out-of-car-calgary-what-to-do",
    title: "Locked Out of Your Car in Calgary? Here's Exactly What to Do",
    excerpt:
      "Step-by-step guide for what to do when you're locked out of your vehicle in Calgary — and why calling a mobile locksmith beats CAA wait times.",
    date: "2026-04-18",
    author: "Servi Auto",
    category: "Locksmith",
    readTime: "3 min",
    metaTitle: "Locked Out of Car Calgary — What To Do | Servi Auto",
    metaDescription:
      "Locked out of your car in Calgary? Here's your step-by-step guide — from checking for unlocked doors to calling a mobile locksmith. Fast help from Servi Auto.",
    content: `
## Step 1 — Don't Panic. Check the Obvious.

Before anything else:
- Try all four doors (including the trunk/hatch)
- Check your phone's Bluetooth car app if your vehicle has connected car features
- Check if any window is open enough to reach the lock

## Step 2 — Call Your Auto Locksmith

A professional automotive locksmith is usually your fastest and cheapest option in Calgary. CAA wait times in peak season (winter, late evenings) routinely run **90+ minutes**. A mobile locksmith like Servi Auto typically dispatches within **30–45 minutes** inside Calgary.

**Why a locksmith instead of a tow truck?** A locksmith opens the door without damaging the vehicle. Some tow truck operators use methods that can scratch door seals or damage the weather stripping.

## Step 3 — Don't Try DIY Methods

Online tutorials show slim jims, shoelaces, and coat hangers. In modern vehicles (2010+), these almost always:
- Fail completely (the mechanisms aren't accessible)
- Damage door seals (expensive to repair)
- Trigger the alarm

## Step 4 — Stay Safe While You Wait

If you're in an unsafe area or it's extreme weather:
- Stay near your vehicle or move to a public indoor space
- Tell the dispatcher your exact location and surroundings
- Keep your phone charged

## Servi Auto Lockout Pricing

Our lockout service starts at **$40** — that's lower than most CAA event fees, and we typically arrive faster.

[Call us now for emergency lockout →](tel:+18255560026)

[Request a quote online →](/request-a-quote)
    `,
  },
];

// ── HOW IT WORKS STEPS ───────────────────────────────────────
export const HOW_IT_WORKS = [
  {
    num: "01",
    icon: "Send",
    title: "Request a Free Quote",
    desc: "Fill out our 2-minute quote form. Tell us your vehicle, service needed, and location. Zero charge to submit.",
  },
  {
    num: "02",
    icon: "FileCheck",
    title: "Get Your Secure Invoice",
    desc: "We review your request and email you a Stripe invoice with exact pricing. You approve before anything happens.",
  },
  {
    num: "03",
    icon: "Car",
    title: "We Come To You",
    desc: "Pay online or tap-to-pay when we arrive. We complete the service at your home, work, or roadside.",
  },
];

// ── TRUST BADGES ─────────────────────────────────────────────
export const TRUST_BADGES = [
  { label: "AMVIC Licensed", icon: "ShieldCheck" },
  { label: "Carfax Reporting", icon: "FileCheck" },
  { label: "Fully Licensed & Insured", icon: "Shield" },
  { label: "5-Star Service", icon: "Star" },
];

// ── SEO — DEFAULT METADATA ────────────────────────────────────
export const SEO = {
  defaultTitle: "Servi Auto | Mobile Tire, Locksmith & Oil Change — Calgary, AB",
  defaultDescription:
    "AMVIC-licensed mobile auto service in Calgary & surrounding areas. Mobile tire service, auto locksmith, and oil change — we come to your home, work, or roadside. Upfront pricing. Request a free quote.",
  keywords: [
    "mobile tire service calgary",
    "mobile tire change calgary",
    "auto locksmith calgary",
    "mobile oil change calgary",
    "flat tire repair calgary",
    "tire swap calgary",
    "car key replacement calgary",
    "locked out of car calgary",
    "roadside assistance calgary",
    "mobile mechanic calgary",
    "TPMS replacement calgary",
    "tire balancing calgary",
    "mobile battery boost calgary",
    "AMVIC licensed tire service calgary",
    "we come to you tire service calgary",
  ],
  twitterHandle: "@serviauto",
  ogImage: "/images/og-default.jpg",
};

// ── NAVIGATION LINKS ──────────────────────────────────────────
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Areas", href: "/service-areas" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];
