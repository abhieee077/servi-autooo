"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";

// ── DATA (imported from data/index.ts in real project) ─────────
const BUSINESS = {
  name: "Servi Auto",
  tagline: "We Keep You Going",
  phone: "+18255560026",
  phoneDisplay: "(825) 556-0026",
  email: "info@serviauto.ca",
  adminEmail: "admin@serviauto.ca",
  address: { city: "Calgary", province: "AB" },
  website: "https://www.serviauto.ca",
  hours: "Daily 7:00 AM – 8:00 PM",
  social: { instagram: "#", facebook: "#", google: "#" },
};

const SERVICES = [
  { id: "tire-swap-rims", category: "Tire", name: "Tire Swap on Rims", price: 80, priceNote: "set of 4", description: "Seasonal swap of already-mounted tire sets at your location.", icon: "⟳" },
  { id: "full-changeover-balance", category: "Tire", name: "Full Changeover + Balance", price: 180, priceNote: "set of 4", description: "Mount & balance 4 tires with torque & safety check.", icon: "⊙" },
  { id: "single-tire-changeover", category: "Tire", name: "Single Tire Changeover", price: 50, priceNote: "per tire", description: "One tire changed when only one needs service.", icon: "⊙" },
  { id: "4-tire-balance", category: "Tire", name: "4-Tire Precision Balance", price: 100, priceNote: "set of 4", description: "Precision balancing reduces vibration & extends tire life.", icon: "⟳" },
  { id: "tire-repair", category: "Tire", name: "Tire Repair", price: 60, priceNote: "per tire", description: "Industry-standard plug or patch repair.", icon: "⚙" },
  { id: "tpms-install", category: "Tire", name: "TPMS Install + Program", price: 65, priceNote: "/sensor + parts", description: "Install & program TPMS sensors for accurate readings.", icon: "◎" },
  { id: "key-fob-duplication", category: "Locksmith", name: "Key & Fob Duplication", price: 150, priceNote: "", description: "Spare keys and fobs cut & programmed on-site.", icon: "⚿" },
  { id: "key-fob-generation", category: "Locksmith", name: "Key & Fob Generation", price: 250, priceNote: "", description: "Full replacement for lost or missing keys and fobs.", icon: "⚿" },
  { id: "car-lockout", category: "Locksmith", name: "Vehicle Lockout Service", price: 40, priceNote: "", description: "Damage-free entry when you're locked out.", icon: "🔓" },
  { id: "oil-change", category: "Oil", name: "Mobile Oil Change", price: 90, priceNote: "from", description: "Full synthetic oil, new filter, Carfax reported.", icon: "💧" },
  { id: "battery-boost-fuel", category: "Roadside", name: "Battery Boost / Fuel Delivery", price: 60, priceNote: "from", description: "Dead battery or out of gas — fast help anywhere.", icon: "⚡" },
  { id: "battery-replacement", category: "Roadside", name: "Battery Replacement", price: 80, priceNote: "+ battery", description: "Supply & install high-quality battery. Test & reset.", icon: "⚡" },
  { id: "battery-diagnostic", category: "Roadside", name: "Battery Diagnostic", price: 30, priceNote: "", description: "Battery health & charging system inspection.", icon: "◈" },
  { id: "flat-tire-roadside", category: "Roadside", name: "Flat Tire Repair (Roadside)", price: 80, priceNote: "", description: "Roadside flat fix — no tow truck, no waiting room.", icon: "⚠" },
];

const SERVICE_AREAS = ["Calgary","Airdrie","Cochrane","Chestermere","Okotoks","Strathmore","Crossfield","Langdon","High River"];
const TIRE_BRANDS = ["Michelin","Bridgestone","Goodyear","Continental","Pirelli","Hankook","Toyo","Yokohama","Dunlop","Firestone","Kumho","Nexen","Cooper","Falken","General Tire","Uniroyal","Hercules","Ironman","Kelly","Laufenn","Westlake","Rovelo","Replika","Envy Wheels"];
const TESTIMONIALS = [
  { name: "Sarah K.", city: "NW Calgary", stars: 5, text: "Flat tire with two kids in the car. Servi Auto arrived in 40 minutes. Absolute lifesavers." },
  { name: "Marcus T.", city: "Airdrie", stars: 5, text: "Winter tire swap at my office at lunch. Fair price, zero upsell, clean work. Best auto service I've had." },
  { name: "Priya R.", city: "Cochrane", stars: 5, text: "Lost my key on Sunday. New fob programmed in my driveway same afternoon. Saved me huge dealership fees." },
  { name: "James O.", city: "SE Calgary", stars: 5, text: "First mobile oil change ever. Done in 25 minutes, Carfax reported same day. Never going back to a shop." },
];
const FAQS = [
  { cat: "General", items: [
    { q: "What areas do you service?", a: "Calgary and surrounding communities including Airdrie, Cochrane, Chestermere, Okotoks, Strathmore, Crossfield, Langdon, and High River. Outside the list? Call us — we often make it work." },
    { q: "What vehicle types do you work on?", a: "Passenger cars, SUVs, crossovers, light trucks, and most vans. For heavy-duty or oversized vehicles, call ahead to confirm." },
    { q: "What are your hours?", a: "Standard hours: 7 AM – 8 PM, seven days a week. Emergency roadside calls handled outside hours on a case-by-case basis." },
    { q: "Are you AMVIC licensed?", a: "Yes. Servi Auto is a fully licensed AMVIC business in Alberta, compliant with all provincial automotive service regulations." },
  ]},
  { cat: "Payments", items: [
    { q: "How does payment work?", a: "(1) Submit quote — no charge. (2) We email you a secure Stripe invoice with exact pricing. (3) Pay online or tap-to-pay when we arrive." },
    { q: "Are quotes really free?", a: "Yes. 100% free. You only pay after accepting the formal invoice." },
    { q: "What payment methods do you accept?", a: "All major credit & debit cards via Stripe (online or our card reader on-site). E-Transfer also accepted." },
    { q: "What's your cancellation policy?", a: "Cancel or reschedule up to 24 hours ahead, no questions asked. Same-day cancellations may have a trip fee." },
  ]},
  { cat: "New Tires", items: [
    { q: "Do you stock tires?", a: "We order per appointment from our supplier network — you get exactly what you want, not just what's in stock." },
    { q: "How long does a tire order take?", a: "Most popular sizes: 24–72 hours. Specialty sizes may take longer; confirmed when quoting." },
    { q: "Can I supply my own tires?", a: "Yes. We install customer-supplied tires at a flat service fee per wheel. Just mention it in your quote request." },
  ]},
  { cat: "Roadside", items: [
    { q: "How fast is emergency dispatch?", a: "Inside Calgary during business hours: typically 30–60 minutes. Outlying areas may be longer." },
    { q: "Do I pay upfront for emergency service?", a: "Yes. Emergency dispatch requires payment before we roll. Secure Stripe invoice sent by text/email within minutes of your call." },
    { q: "What if it can't be fixed on-site?", a: "We'll diagnose honestly, give you options, and help coordinate a tow if needed. You only pay for the trip & diagnostic." },
  ]},
];

const BLOG_POSTS = [
  {
    slug: "when-to-swap-winter-tires-calgary-2026",
    title: "When to Put On Winter Tires in Calgary — 2026 Guide",
    excerpt: "Calgary winters arrive suddenly. Here's exactly when to swap and how mobile service makes it easier than ever.",
    date: "2026-04-01", category: "Tires", readTime: "4 min",
    content: `## The Short Answer: Before October 15

Calgary winters can arrive fast. The rule of thumb: swap when the forecast shows consistent overnight lows of +7°C or below — that's when all-season rubber starts losing grip.

For 2026, most Alberta tire pros recommend an **October 1–15 window** for winter tire installation.

## Why Winter Tires Matter in Calgary

All-season tires are a compromise. In cold temperatures their rubber compound hardens, reducing grip by up to 40%. Winter tires use a silica-based compound that stays flexible down to -40°C.

Key facts:
- Winter tires reduce stopping distances by up to **25%** on snow and ice
- At -20°C, all-seasons behave like hockey pucks compared to winter rubber
- Alberta's black ice risk peaks in November and March

## Spring Swap: When to Switch Back

April 1–15 is the window for swapping back to summer or all-seasons. Watch for sustained overnight lows above +7°C. Leaving winter tires on through summer accelerates wear significantly.

## How Mobile Tire Service Makes It Easy

The traditional tire swap means booking a shop weeks in advance, dropping your car off, arranging transport, and picking it up later.

With Servi Auto, you request a quote, receive a Stripe invoice, and we swap your tires **at your home or office** — no shop visit required. Most seasonal swaps take under 45 minutes.

[Request a quote for your tire swap →](/request-a-quote)`,
  },
  {
    slug: "mobile-vs-shop-oil-change-calgary",
    title: "Mobile Oil Change vs. Shop: What's Actually Better?",
    excerpt: "A straight comparison — cost, convenience, quality, Carfax reporting. Which one wins for Calgary drivers?",
    date: "2026-04-10", category: "Oil Change", readTime: "3 min",
    content: `## The Core Difference

At a traditional shop, your car comes to the equipment. With mobile service, the equipment comes to your car.

## Time Comparison

| | Traditional Shop | Servi Auto Mobile |
|---|---|---|
| Drive time | 10–30 min each way | Zero |
| Waiting time | 45–90 min | Zero |
| Total time cost | 1.5–3 hours | ~25 minutes |

## Quality

Mobile oil changes use the same full-synthetic oil, same filter brands, and same procedures as a shop. The difference is location, not quality.

Servi Auto reports every service to **Carfax Canada** — the same reporting done by major shop chains.

## Cost

Shop oil changes for a modern vehicle with synthetic oil typically run **$90–$130** in Calgary. Servi Auto starts at **$90** — in the same range, with the shop visiting you.

[Request a mobile oil change quote →](/request-a-quote)`,
  },
  {
    slug: "locked-out-of-car-calgary-what-to-do",
    title: "Locked Out of Your Car in Calgary? Here's What to Do",
    excerpt: "Step-by-step: from checking for unlocked doors to calling a mobile locksmith that beats CAA wait times.",
    date: "2026-04-18", category: "Locksmith", readTime: "3 min",
    content: `## Step 1 — Don't Panic. Check the Obvious.

Before anything else:
- Try all four doors (including the trunk/hatch)
- Check your phone's Bluetooth car app if your vehicle has connected car features
- Check if any window is open enough to reach the lock

## Step 2 — Call Your Auto Locksmith

A professional automotive locksmith is usually your fastest and cheapest option. CAA wait times in peak season routinely run **90+ minutes**. A mobile locksmith like Servi Auto typically dispatches within **30–45 minutes** inside Calgary.

## Step 3 — Don't Try DIY Methods

Online tutorials show slim jims and coat hangers. In modern vehicles (2010+), these almost always fail completely or damage door seals.

## Step 4 — Stay Safe While You Wait

If you're in an unsafe area or it's extreme weather, move to a public indoor space and tell the dispatcher your exact location.

## Servi Auto Lockout Pricing

Our lockout service starts at **$40** — lower than most CAA event fees, and we typically arrive faster.

[Call us now for emergency lockout →](tel:+18255560026)`,
  },
];

// ── STYLES ─────────────────────────────────────────────────────
const S = `
@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@1,700;1,800;1,900;0,700;0,800&family=Manrope:wght@400;500;600;700;800&display=swap');
*,*::before,*::after{box-sizing:border-box;}
html{scroll-behavior:smooth;}
:root{
  --r:hsl(356,88%,50%);
  --rb:hsl(356,92%,58%);
  --rd:hsl(356,92%,38%);
  --rg:hsla(356,88%,50%,.32);
  --rs:hsla(356,88%,50%,.08);
  --bg:hsl(0,0%,3.5%);
  --bgc:hsl(0,0%,7%);
  --bgr:hsl(0,0%,10.5%);
  --brd:hsl(0,0%,16%);
  --brdl:hsl(0,0%,22%);
  --t1:hsl(0,0%,97%);
  --t2:hsl(0,0%,78%);
  --t3:hsl(0,0%,56%);
  --t4:hsl(0,0%,38%);
  --ok:hsl(142,70%,48%);
  --warn:hsl(38,95%,55%);
  --D:'Barlow Condensed',system-ui,sans-serif;
  --B:'Manrope',system-ui,sans-serif;
  --E:cubic-bezier(.16,1,.3,1);
  --maxw:1280px;
  --gutter:clamp(1rem,3vw,2rem);
}
body,.sa-wrap{margin:0;padding:0;background:var(--bg);color:var(--t1);font-family:var(--B);-webkit-font-smoothing:antialiased;overflow-x:hidden;line-height:1.55;}
img,video{max-width:100%;display:block;}
button{font-family:inherit;cursor:pointer;border:none;background:none;color:inherit;}
a{color:inherit;text-decoration:none;}
p,h1,h2,h3,h4{margin:0;}
ul,ol{list-style:none;padding:0;margin:0;}
input,textarea,select{font-family:inherit;}

/* Grain */
.sa-wrap::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;opacity:.5;
  background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .06 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  mix-blend-mode:overlay;}
.sa-page{position:relative;z-index:1;}

/* Layout */
.con{max-width:var(--maxw);margin:0 auto;padding:0 var(--gutter);}
.sec{padding:clamp(4rem,9vw,7.5rem) 0;position:relative;}
.sec-hd{text-align:center;max-width:720px;margin:0 auto clamp(2.5rem,5vw,3.5rem);}
.sec-hd.lft{text-align:left;margin-left:0;}
.sec-title{font-family:var(--D);font-weight:800;font-style:italic;text-transform:uppercase;line-height:.92;font-size:clamp(2rem,4.5vw,3.5rem);margin:.75rem 0 1rem;letter-spacing:-.01em;}
.sec-sub{color:var(--t2);font-size:1.05rem;line-height:1.6;}
.kicker{display:inline-flex;align-items:center;gap:.6rem;font-size:.72rem;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--r);}
.kicker::before{content:"";display:block;width:28px;height:2px;background:var(--r);flex-shrink:0;}
.chrome{background:linear-gradient(175deg,#fff 0%,#d2d2d2 40%,#848484 50%,#e0e0e0 60%,#fff 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 0 rgba(0,0,0,.5));}

/* Buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.55rem;padding:.95rem 1.75rem;font-weight:700;font-size:.9rem;letter-spacing:.05em;text-transform:uppercase;border-radius:3px;transition:all .28s var(--E);position:relative;overflow:hidden;white-space:nowrap;cursor:pointer;}
.btn-lg{padding:1.2rem 2.25rem;font-size:.98rem;}
.btn-p{background:var(--r);color:#fff;box-shadow:0 8px 24px -8px var(--rg),inset 0 1px 0 rgba(255,255,255,.18);}
.btn-p:hover{background:var(--rb);transform:translateY(-2px);box-shadow:0 16px 32px -8px var(--rg);}
.btn-p::after{content:"";position:absolute;top:0;left:-100%;width:100%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.22),transparent);transition:left .55s var(--E);}
.btn-p:hover::after{left:100%;}
.btn-g{background:transparent;color:var(--t1);border:1px solid var(--brd);}
.btn-g:hover{border-color:var(--r);color:var(--rb);background:var(--rs);}
.btn-w{background:#fff;color:hsl(356,88%,40%);}
.btn-w:hover{background:var(--bg);color:#fff;transform:translateY(-2px);}

/* Header */
.hdr{position:sticky;top:0;z-index:50;background:rgba(9,9,9,.85);backdrop-filter:blur(16px);border-bottom:1px solid var(--brd);}
.hdr-in{display:flex;align-items:center;justify-content:space-between;padding:.9rem 0;}
.logo{display:flex;align-items:center;gap:.7rem;cursor:pointer;}
.logo-icon{width:42px;height:42px;background:linear-gradient(135deg,var(--r),var(--rd));display:grid;place-items:center;clip-path:polygon(15% 0,100% 0,85% 100%,0 100%);box-shadow:0 4px 12px var(--rg);font-size:1.1rem;color:#fff;font-style:italic;}
.logo-name{font-family:var(--D);font-weight:900;font-style:italic;font-size:1.6rem;line-height:1;letter-spacing:-.01em;}
.logo-name span{color:var(--r);}
.logo-sub{display:block;font-size:.52rem;font-weight:700;letter-spacing:.35em;color:var(--t4);text-transform:uppercase;font-style:normal;margin-top:2px;}
.nav{display:flex;align-items:center;gap:1.75rem;}
.nav-link{font-size:.88rem;font-weight:600;color:var(--t2);padding:.5rem 0;position:relative;transition:color .2s;cursor:pointer;}
.nav-link:hover,.nav-link.on{color:var(--rb);}
.nav-link.on::after{content:"";position:absolute;bottom:-4px;left:0;right:0;height:2px;background:var(--r);}
.hdr-right{display:flex;align-items:center;gap:.65rem;}
.mobile-tog{display:none;width:44px;height:44px;border:1px solid var(--brd);border-radius:4px;align-items:center;justify-content:center;font-size:1.2rem;}
.ph-compact{display:none;align-items:center;gap:.35rem;color:var(--rb);font-weight:700;font-size:.88rem;}
@media(max-width:960px){
  .nav,.hdr-right .btn{display:none;}
  .mobile-tog{display:inline-flex;}
  .ph-compact{display:inline-flex;}
}

/* Drawer */
.drw{position:fixed;top:0;right:0;bottom:0;width:min(380px,92%);background:var(--bgc);z-index:100;padding:2rem 1.5rem;transform:translateX(100%);transition:transform .35s var(--E);box-shadow:-20px 0 60px rgba(0,0,0,.6);border-left:1px solid var(--brd);overflow-y:auto;}
.drw.open{transform:translateX(0);}
.drw-bk{position:fixed;inset:0;background:rgba(0,0,0,.6);backdrop-filter:blur(4px);z-index:90;opacity:0;pointer-events:none;transition:opacity .3s;}
.drw-bk.open{opacity:1;pointer-events:all;}
.drw-close{position:absolute;top:1rem;right:1rem;width:40px;height:40px;display:grid;place-items:center;border:1px solid var(--brd);border-radius:4px;font-size:1.2rem;}
.drw-nav{display:flex;flex-direction:column;gap:.25rem;margin:3rem 0 2rem;}
.drw-nav button{text-align:left;padding:1rem;font-family:var(--D);font-size:1.4rem;font-weight:800;font-style:italic;text-transform:uppercase;border-bottom:1px solid var(--brd);color:var(--t2);transition:all .2s;}
.drw-nav button:hover,.drw-nav button.on{color:var(--rb);padding-left:1.5rem;}

/* Hero */
.hero{padding:clamp(3rem,8vw,6rem) 0 clamp(4rem,9vw,7rem);position:relative;overflow:hidden;}
.hero::before{content:"";position:absolute;top:-10%;right:-15%;width:70%;height:120%;background:radial-gradient(ellipse,var(--rg) 0%,transparent 60%);pointer-events:none;filter:blur(40px);}
.hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:3rem;align-items:center;position:relative;}
@media(max-width:860px){.hero-grid{grid-template-columns:1fr;gap:2rem;}}
.hero-title{font-family:var(--D);font-weight:800;font-style:italic;text-transform:uppercase;line-height:.92;letter-spacing:-.01em;font-size:clamp(2.75rem,7.5vw,6rem);margin:0 0 1.25rem;}
.hero-title .red{color:var(--r);}
.hero-sub{font-size:clamp(1rem,1.3vw,1.15rem);color:var(--t2);max-width:540px;margin:0 0 2rem;line-height:1.55;}
.hero-sub .ac{color:var(--rb);font-weight:700;}
.hero-cta{display:flex;gap:.75rem;flex-wrap:wrap;margin-bottom:2.5rem;}
.trust-bar{display:flex;flex-wrap:wrap;gap:1.25rem 1.75rem;padding-top:2rem;border-top:1px solid var(--brd);}
.trust-item{display:flex;align-items:center;gap:.5rem;font-size:.75rem;font-weight:700;letter-spacing:.12em;color:var(--t2);text-transform:uppercase;}
.trust-item .dot{width:6px;height:6px;background:var(--r);border-radius:50%;flex-shrink:0;}

/* Hero wheel */
.hero-vis{position:relative;aspect-ratio:1/1;max-width:520px;margin-left:auto;}
@media(max-width:860px){.hero-vis{max-width:360px;margin:0 auto;}}
.wheel{position:absolute;inset:0;border-radius:50%;border:2px solid var(--brd);
  background:radial-gradient(circle at 50% 50%,var(--brd) 0%,var(--bg) 42%,transparent 44%),
  conic-gradient(from 0deg,#181818,#2a2a2a,#181818,#2a2a2a,#181818,#2a2a2a,#181818);
  box-shadow:0 0 80px rgba(0,0,0,.8),inset 0 0 40px rgba(0,0,0,.6);
  animation:spin 60s linear infinite;}
.wheel::before{content:"";position:absolute;inset:8%;border-radius:50%;
  background:repeating-conic-gradient(from 0deg,transparent 0deg 18deg,rgba(255,255,255,.025) 18deg 20deg);
  border:1px solid var(--brd);}
.wheel::after{content:"";position:absolute;inset:38%;border-radius:50%;
  background:radial-gradient(circle,var(--r) 0%,var(--rd) 100%);box-shadow:0 0 30px var(--rg);}
@keyframes spin{to{transform:rotate(360deg);}}
.badge{position:absolute;background:var(--bgc);border:1px solid var(--brd);padding:.8rem 1rem;border-radius:8px;display:flex;align-items:center;gap:.6rem;box-shadow:0 20px 40px rgba(0,0,0,.5);backdrop-filter:blur(8px);animation:float 6s ease-in-out infinite;}
.badge-icon{width:30px;height:30px;background:var(--r);border-radius:6px;display:grid;place-items:center;flex-shrink:0;font-size:.85rem;}
.badge-lbl{font-size:.62rem;font-weight:700;letter-spacing:.15em;color:var(--t3);text-transform:uppercase;}
.badge-val{font-family:var(--D);font-weight:800;font-style:italic;font-size:.95rem;text-transform:uppercase;}
.b1{top:8%;left:-8%;animation-delay:0s;}
.b2{bottom:18%;right:-6%;animation-delay:2s;}
.b3{bottom:-2%;left:18%;animation-delay:4s;}
@keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-10px);}}

/* Pillars */
.pillars-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;}
@media(max-width:860px){.pillars-grid{grid-template-columns:1fr;}}
.pillar{position:relative;background:var(--bgc);border:1px solid var(--brd);padding:2.5rem 2rem 2rem;overflow:hidden;transition:all .35s var(--E);cursor:pointer;}
.pillar::before{content:"";position:absolute;top:0;right:0;width:70px;height:70px;background:var(--r);clip-path:polygon(100% 0,0 0,100% 100%);transition:all .35s var(--E);}
.pillar:hover{border-color:var(--r);transform:translateY(-6px);box-shadow:0 28px 60px -24px rgba(228,6,19,.35);}
.pillar:hover::before{width:100px;height:100px;}
.pillar-num{font-family:var(--D);font-weight:900;font-style:italic;font-size:5rem;color:var(--brd);line-height:1;margin-bottom:1rem;transition:color .3s;}
.pillar:hover .pillar-num{color:var(--r);}
.pillar-ico{width:54px;height:54px;background:var(--bgr);border:1px solid var(--brd);border-radius:8px;display:grid;place-items:center;margin-bottom:1.25rem;font-size:1.4rem;transition:all .3s;}
.pillar:hover .pillar-ico{background:var(--r);border-color:var(--r);}
.pillar-name{font-family:var(--D);font-weight:800;font-style:italic;font-size:1.85rem;text-transform:uppercase;line-height:1;margin-bottom:.5rem;}
.pillar-tag{font-size:.72rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--rb);margin-bottom:1rem;}
.pillar-blurb{color:var(--t2);line-height:1.6;margin-bottom:1.5rem;font-size:.93rem;}
.pillar-foot{display:flex;align-items:center;justify-content:space-between;padding-top:1.25rem;border-top:1px solid var(--brd);}
.pillar-price{font-size:.72rem;color:var(--t3);text-transform:uppercase;letter-spacing:.1em;}
.pillar-price b{color:#fff;font-family:var(--D);font-weight:900;font-style:italic;font-size:1.5rem;margin-left:.2rem;}
.pillar-arr{width:40px;height:40px;background:var(--bgr);border-radius:50%;display:grid;place-items:center;transition:all .3s;color:var(--t3);font-size:1.1rem;}
.pillar:hover .pillar-arr{background:var(--r);color:#fff;transform:rotate(-45deg) scale(1.1);}

/* How it works */
.how{background:var(--bgc);border-top:1px solid var(--brd);border-bottom:1px solid var(--brd);}
.how-steps{display:grid;grid-template-columns:1fr 36px 1fr 36px 1fr;gap:1.5rem;align-items:center;}
@media(max-width:860px){.how-steps{grid-template-columns:1fr;}}
.how-step{background:var(--bgr);border:1px solid var(--brd);padding:2rem 1.75rem;text-align:center;transition:all .3s;}
.how-step:hover{border-color:var(--r);transform:translateY(-4px);}
.how-step-num{font-family:var(--D);font-weight:900;font-style:italic;font-size:3rem;color:var(--r);line-height:1;opacity:.9;}
.how-ico{width:70px;height:70px;background:var(--bgc);border:2px solid var(--r);border-radius:50%;display:grid;place-items:center;margin:1rem auto;font-size:1.6rem;}
.how-step h3{font-family:var(--D);font-weight:800;font-style:italic;font-size:1.35rem;text-transform:uppercase;margin:.5rem 0;line-height:1.1;}
.how-step p{color:var(--t2);font-size:.9rem;}
.how-arr{color:var(--r);display:grid;place-items:center;font-size:1.5rem;}
@media(max-width:860px){.how-arr{display:none;}}
.reassure{text-align:center;margin-top:2rem;padding:1.25rem 1.5rem;background:rgba(228,6,19,.06);border:1px solid rgba(228,6,19,.2);border-radius:4px;font-size:.95rem;}
.reassure b{color:var(--rb);}

/* Brands */
.brands{background:var(--bgc);border-top:1px solid var(--brd);border-bottom:1px solid var(--brd);padding:2.5rem 0;overflow:hidden;}
.brands-title{text-align:center;font-size:.72rem;font-weight:700;letter-spacing:.25em;text-transform:uppercase;color:var(--t4);margin-bottom:1.5rem;}
.brands-title span{color:var(--r);}
.marquee{display:flex;gap:3rem;animation:marquee 40s linear infinite;width:max-content;}
.brand-nm{font-family:var(--D);font-weight:900;font-style:italic;font-size:1.6rem;color:var(--t4);text-transform:uppercase;white-space:nowrap;letter-spacing:.02em;transition:color .2s;}
.brand-nm:hover{color:var(--t1);}
@keyframes marquee{to{transform:translateX(-50%);}}

/* Services grid */
.svc-filters{display:flex;gap:.5rem;flex-wrap:wrap;justify-content:center;margin-bottom:2rem;}
.svc-filter{padding:.6rem 1.2rem;background:var(--bgc);border:1px solid var(--brd);font-weight:700;font-size:.78rem;letter-spacing:.08em;text-transform:uppercase;color:var(--t2);transition:all .2s;border-radius:3px;cursor:pointer;}
.svc-filter.on,.svc-filter:hover{background:var(--r);border-color:var(--r);color:#fff;}
.svcs-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;}
@media(max-width:860px){.svcs-grid{grid-template-columns:repeat(2,1fr);}}
@media(max-width:540px){.svcs-grid{grid-template-columns:1fr;}}
.svc-card{background:var(--bgc);border:1px solid var(--brd);padding:1.5rem;transition:all .25s var(--E);position:relative;}
.svc-card:hover{border-color:var(--r);background:var(--bgr);transform:translateY(-3px);}
.svc-cat{font-size:.62rem;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:var(--rb);margin-bottom:.5rem;}
.svc-name{font-family:var(--D);font-weight:800;font-style:italic;font-size:1.3rem;text-transform:uppercase;line-height:1.1;margin-bottom:.75rem;}
.svc-desc{color:var(--t2);font-size:.88rem;margin-bottom:1.25rem;line-height:1.5;}
.svc-foot{display:flex;align-items:flex-end;justify-content:space-between;padding-top:1rem;border-top:1px solid var(--brd);}
.svc-price{font-family:var(--D);font-weight:900;font-style:italic;font-size:2rem;color:#fff;line-height:1;}
.svc-price sup{font-size:.85rem;color:var(--t3);vertical-align:top;font-weight:700;}
.svc-price-note{display:block;font-size:.62rem;color:var(--t3);text-transform:uppercase;letter-spacing:.1em;margin-top:.25rem;font-style:normal;font-family:var(--B);font-weight:700;}
.svc-ico{font-size:1.8rem;color:var(--rb);opacity:.8;}

/* Areas */
.areas-wrap{display:grid;grid-template-columns:1fr 1fr;gap:2rem;align-items:center;}
@media(max-width:860px){.areas-wrap{grid-template-columns:1fr;}}
.area-chips{display:grid;grid-template-columns:repeat(3,1fr);gap:.65rem;margin-top:1.5rem;}
@media(max-width:520px){.area-chips{grid-template-columns:repeat(2,1fr);}}
.area-chip{background:var(--bgc);border:1px solid var(--brd);padding:.85rem 1rem;display:flex;align-items:center;gap:.5rem;font-weight:600;font-size:.88rem;color:var(--t2);transition:all .2s;cursor:pointer;}
.area-chip:hover{border-color:var(--r);color:var(--rb);background:var(--bgr);transform:translateX(4px);}
.area-chip .pin{color:var(--r);flex-shrink:0;}
.map-vis{aspect-ratio:4/3;background:linear-gradient(180deg,var(--bgr) 0%,var(--bgc) 100%);border:1px solid var(--brd);position:relative;overflow:hidden;}
.map-vis::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px);background-size:40px 40px;}
.map-ring{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);border:1px solid rgba(228,6,19,.3);border-radius:50%;}
.r1{width:25%;aspect-ratio:1;background:rgba(228,6,19,.1);}
.r2{width:55%;aspect-ratio:1;animation:pr 3s ease-in-out infinite;}
.r3{width:85%;aspect-ratio:1;animation:pr 3s ease-in-out infinite 1.5s;}
@keyframes pr{0%,100%{opacity:.4;transform:translate(-50%,-50%) scale(1);}50%{opacity:.1;transform:translate(-50%,-50%) scale(1.05);}}
.map-pin{position:absolute;top:50%;left:50%;transform:translate(-50%,-100%);font-size:2.5rem;filter:drop-shadow(0 4px 12px var(--rg));z-index:2;}
.map-lbl{position:absolute;top:calc(50% + 20px);left:50%;transform:translateX(-50%);font-family:var(--D);font-weight:800;font-style:italic;font-size:1.6rem;text-transform:uppercase;letter-spacing:.05em;z-index:2;}

/* Testimonials */
.testi-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1.25rem;}
@media(max-width:1024px){.testi-grid{grid-template-columns:repeat(2,1fr);}}
@media(max-width:600px){.testi-grid{grid-template-columns:1fr;}}
.testi{background:var(--bgc);border:1px solid var(--brd);padding:1.75rem 1.5rem;}
.testi-stars{color:var(--warn);margin-bottom:1rem;font-size:.9rem;}
.testi-text{font-size:.95rem;line-height:1.6;margin-bottom:1.25rem;color:var(--t1);}
.testi-text::before{content:"";display:block;width:28px;height:3px;background:var(--r);margin-bottom:1rem;}
.testi-name{font-weight:800;font-size:.92rem;}
.testi-city{font-size:.72rem;color:var(--t3);text-transform:uppercase;letter-spacing:.1em;margin-top:.2rem;}

/* CTA Band */
.cta-band{background:linear-gradient(120deg,var(--rd) 0%,var(--r) 50%,var(--rb) 100%);padding:clamp(3rem,6vw,5rem) 0;position:relative;overflow:hidden;}
.cta-band::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(45deg,transparent 0 20px,rgba(0,0,0,.05) 20px 21px);}
.cta-in{display:flex;align-items:center;justify-content:space-between;gap:2rem;flex-wrap:wrap;position:relative;}
.cta-title{font-family:var(--D);font-weight:800;font-style:italic;text-transform:uppercase;font-size:clamp(1.75rem,4vw,3rem);color:#fff;line-height:.95;margin-bottom:.5rem;}
.cta-sub{color:rgba(255,255,255,.9);font-size:1rem;}
.cta-acts{display:flex;gap:.75rem;flex-wrap:wrap;}
.cta-acts .btn-w{box-shadow:0 8px 24px rgba(0,0,0,.2);}
.cta-acts .btn-g{border-color:rgba(255,255,255,.35);color:#fff;}
.cta-acts .btn-g:hover{background:rgba(0,0,0,.2);border-color:#fff;color:#fff;}

/* FAQs */
.faq-cats{display:flex;gap:.5rem;flex-wrap:wrap;justify-content:center;margin-bottom:2rem;}
.faq-cat{padding:.75rem 1.25rem;background:var(--bgc);border:1px solid var(--brd);font-family:var(--D);font-weight:800;font-style:italic;font-size:1.1rem;text-transform:uppercase;color:var(--t2);transition:all .2s;cursor:pointer;}
.faq-cat.on{background:var(--r);border-color:var(--r);color:#fff;}
.faq-cat:hover:not(.on){color:var(--rb);border-color:var(--r);}
.faq-list{display:flex;flex-direction:column;gap:.5rem;max-width:820px;margin:0 auto;}
.faq-item{background:var(--bgc);border:1px solid var(--brd);overflow:hidden;transition:border-color .2s;}
.faq-item.op{border-color:var(--r);}
.faq-q{width:100%;text-align:left;padding:1.25rem 1.5rem;display:flex;align-items:center;justify-content:space-between;gap:1rem;font-weight:700;font-size:1rem;cursor:pointer;}
.faq-ico{flex-shrink:0;color:var(--rb);font-size:1.1rem;transition:transform .3s var(--E);}
.faq-item.op .faq-ico{transform:rotate(180deg);}
.faq-a{max-height:0;overflow:hidden;transition:max-height .4s var(--E);}
.faq-a-in{padding:0 1.5rem 1.5rem;color:var(--t2);line-height:1.6;}
.faq-item.op .faq-a{max-height:400px;}

/* Blog */
.blog-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.25rem;}
@media(max-width:860px){.blog-grid{grid-template-columns:1fr;}}
.blog-card{background:var(--bgc);border:1px solid var(--brd);transition:all .25s;cursor:pointer;overflow:hidden;}
.blog-card:hover{border-color:var(--r);transform:translateY(-4px);}
.blog-img{aspect-ratio:16/9;background:linear-gradient(135deg,var(--bgr),var(--brd));display:flex;align-items:center;justify-content:center;font-size:2.5rem;border-bottom:1px solid var(--brd);}
.blog-body{padding:1.5rem;}
.blog-meta{display:flex;align-items:center;gap:.75rem;margin-bottom:.75rem;font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:var(--t3);}
.blog-cat{color:var(--rb);}
.blog-title{font-family:var(--D);font-weight:800;font-style:italic;font-size:1.35rem;text-transform:uppercase;line-height:1.1;margin-bottom:.75rem;transition:color .2s;}
.blog-card:hover .blog-title{color:var(--rb);}
.blog-exc{color:var(--t2);font-size:.88rem;line-height:1.5;}

/* About */
.about-grid{display:grid;grid-template-columns:1.1fr 1fr;gap:3rem;align-items:center;}
@media(max-width:860px){.about-grid{grid-template-columns:1fr;}}
.about-vis{aspect-ratio:4/5;background:linear-gradient(135deg,transparent 50%,var(--rg) 100%),linear-gradient(180deg,var(--bgr),var(--bg));border:1px solid var(--brd);display:grid;place-items:center;}
.about-vis-inner{width:70%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 50% 50%,var(--brd) 0%,var(--bg) 48%,transparent 50%),conic-gradient(from 45deg,#1a1a1a,#3a3a3a,#1a1a1a,#3a3a3a);box-shadow:0 0 60px rgba(228,6,19,.3);border:2px solid var(--brdl);display:grid;place-items:center;}
.about-vis-inner span{font-family:var(--D);font-weight:900;font-style:italic;font-size:5rem;color:var(--r);text-shadow:0 4px 20px var(--rg);}
.vals-grid{display:grid;grid-template-columns:1fr 1fr;gap:.75rem;margin-top:2rem;}
.val{background:var(--bgc);border:1px solid var(--brd);padding:1.25rem;}
.val-ico{font-size:1.2rem;margin-bottom:.6rem;color:var(--rb);}
.val-title{font-weight:800;font-size:.92rem;margin-bottom:.25rem;}
.val-desc{font-size:.8rem;color:var(--t3);line-height:1.5;}

/* Contact */
.contact-grid{display:grid;grid-template-columns:1fr 1.2fr;gap:2rem;}
@media(max-width:860px){.contact-grid{grid-template-columns:1fr;}}
.contact-card{background:var(--bgc);border:1px solid var(--brd);padding:2rem;}
.contact-meth{display:flex;align-items:center;gap:1rem;padding:1rem 0;border-bottom:1px solid var(--brd);}
.contact-meth:last-child{border-bottom:none;}
.contact-ico{width:46px;height:46px;background:var(--bgr);border-radius:8px;display:grid;place-items:center;flex-shrink:0;font-size:1.2rem;color:var(--rb);}
.contact-lbl{font-size:.68rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--t3);}
.contact-val{font-family:var(--D);font-weight:800;font-style:italic;font-size:1.2rem;color:#fff;}

/* Emergency */
.emergency-hero{padding:4rem 0;background:radial-gradient(ellipse at center,rgba(228,6,19,.2) 0%,transparent 70%),var(--bg);text-align:center;position:relative;overflow:hidden;border-bottom:1px solid var(--brd);}
.emergency-hero::before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:repeating-linear-gradient(90deg,var(--r) 0 30px,var(--warn) 30px 60px);animation:ws 2s linear infinite;}
@keyframes ws{from{background-position:0 0;}to{background-position:60px 0;}}
.em-title{font-family:var(--D);font-weight:800;font-style:italic;text-transform:uppercase;line-height:.92;font-size:clamp(2.5rem,7vw,5rem);margin:1rem 0;}
.em-call{display:inline-flex;align-items:center;gap:1rem;padding:1.5rem 2.5rem;background:var(--r);color:#fff;font-family:var(--D);font-weight:900;font-style:italic;font-size:2rem;text-transform:uppercase;border-radius:6px;box-shadow:0 20px 40px var(--rg);animation:pb 2s ease-in-out infinite;margin:.5rem;text-decoration:none;}
@keyframes pb{0%,100%{box-shadow:0 20px 40px var(--rg);}50%{box-shadow:0 20px 60px rgba(228,6,19,.6);}}
.em-call:hover{transform:translateY(-3px) scale(1.02);}
.em-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-top:2rem;}
@media(max-width:700px){.em-grid{grid-template-columns:1fr;}}
.em-card{background:var(--bgc);border:1px solid var(--brd);padding:1.5rem;text-align:center;}
.em-ico{width:56px;height:56px;border-radius:50%;background:rgba(228,6,19,.1);border:1px solid var(--r);display:grid;place-items:center;font-size:1.4rem;margin:0 auto 1rem;}
.em-name{font-family:var(--D);font-weight:800;font-style:italic;font-size:1.3rem;text-transform:uppercase;margin:0 0 .5rem;}
.em-price{color:var(--t2);font-size:.9rem;}

/* Form / Quote wizard */
.form-wrap{background:var(--bgc);border:1px solid var(--brd);padding:clamp(1.5rem,3vw,2.5rem);max-width:740px;margin:0 auto;}
.steps-bar{display:flex;align-items:center;margin-bottom:2rem;gap:.4rem;}
.step-dot{flex:1;display:flex;flex-direction:column;align-items:center;gap:.35rem;}
.step-cir{width:34px;height:34px;border-radius:50%;background:var(--bgr);border:2px solid var(--brd);display:grid;place-items:center;font-weight:800;font-size:.85rem;transition:all .3s;color:var(--t3);}
.step-dot.ac .step-cir{background:var(--r);border-color:var(--r);color:#fff;box-shadow:0 0 0 6px rgba(228,6,19,.15);}
.step-dot.dn .step-cir{background:var(--ok);border-color:var(--ok);color:#fff;}
.step-lbl{font-size:.65rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--t3);text-align:center;}
.step-dot.ac .step-lbl{color:var(--rb);}
@media(max-width:560px){.step-lbl{display:none;}}
.step-line{height:2px;flex:1;background:var(--brd);margin-bottom:22px;transition:background .3s;}
.step-line.dn{background:var(--ok);}
.svc-picker{display:grid;grid-template-columns:repeat(2,1fr);gap:.65rem;}
@media(max-width:520px){.svc-picker{grid-template-columns:1fr;}}
.svc-pick{padding:1.1rem;background:var(--bg);border:2px solid var(--brd);text-align:left;cursor:pointer;transition:all .2s;border-radius:3px;}
.svc-pick:hover{border-color:var(--r);background:var(--bgr);}
.svc-pick.sel{border-color:var(--r);background:rgba(228,6,19,.08);}
.svc-pick-hd{display:flex;align-items:center;gap:.65rem;margin-bottom:.2rem;}
.svc-pick-ico{width:36px;height:36px;background:var(--bgr);border-radius:6px;display:grid;place-items:center;font-size:1rem;flex-shrink:0;transition:all .2s;}
.svc-pick.sel .svc-pick-ico{background:var(--r);}
.svc-pick-name{font-weight:800;font-size:.92rem;}
.svc-pick-desc{font-size:.78rem;color:var(--t3);margin-top:.2rem;}
.fld{margin-bottom:1.25rem;}
.lbl{display:block;font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--t3);margin-bottom:.42rem;}
.lbl .req{color:var(--r);}
.inp,.ta,.sel{width:100%;padding:.88rem 1rem;background:var(--bg);border:1px solid var(--brd);color:var(--t1);font-family:var(--B);font-size:.95rem;border-radius:3px;transition:border-color .2s,box-shadow .2s;}
.inp:focus,.ta:focus,.sel:focus{outline:none;border-color:var(--r);box-shadow:0 0 0 3px rgba(228,6,19,.18);}
.inp::placeholder,.ta::placeholder{color:var(--t4);}
.ta{resize:vertical;min-height:110px;}
.sel{appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath fill='%23888' d='M6 8L0 0h12z'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 1rem center;padding-right:2.5rem;}
.row2{display:grid;grid-template-columns:1fr 1fr;gap:1rem;}
@media(max-width:500px){.row2{grid-template-columns:1fr;}}
.chk{display:flex;align-items:flex-start;gap:.7rem;cursor:pointer;padding:.5rem 0;}
.chk input{display:none;}
.chk-box{width:22px;height:22px;background:var(--bg);border:2px solid var(--brd);border-radius:3px;display:grid;place-items:center;flex-shrink:0;margin-top:2px;transition:all .2s;}
.chk input:checked ~ .chk-box{background:var(--r);border-color:var(--r);}
.chk-lbl{font-size:.93rem;color:var(--t2);}
.ferr{color:var(--r);font-size:.78rem;margin-top:.28rem;}
.upload-zone{display:flex;align-items:center;justify-content:center;gap:.5rem;padding:1rem;background:var(--bg);border:2px dashed var(--brd);cursor:pointer;border-radius:3px;transition:border-color .2s;}
.upload-zone:hover{border-color:var(--r);}
.upload-zone-txt{color:var(--t2);font-size:.9rem;}
.form-acts{display:flex;align-items:center;justify-content:space-between;gap:1rem;margin-top:2rem;padding-top:2rem;border-top:1px solid var(--brd);}
.form-acts.end{justify-content:flex-end;}
.review-list{background:var(--bg);border:1px solid var(--brd);border-radius:3px;overflow:hidden;}
.review-row{display:grid;grid-template-columns:140px 1fr;padding:.6rem 1rem;border-bottom:1px solid var(--brd);font-size:.88rem;gap:.75rem;}
.review-row:last-child{border-bottom:none;}
.review-key{font-size:.7rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--t3);}
.review-val{color:#fff;font-weight:600;word-break:break-word;}
.warn-box{background:rgba(228,6,19,.06);border:1px solid rgba(228,6,19,.22);border-radius:4px;padding:1rem 1.25rem;display:flex;gap:.75rem;align-items:flex-start;margin-top:1.25rem;font-size:.88rem;color:var(--t2);}
.warn-box .wico{color:var(--rb);flex-shrink:0;margin-top:2px;font-size:1rem;}

/* Success */
.success{text-align:center;padding:3rem 2rem;}
.success-ico{width:88px;height:88px;background:var(--ok);border-radius:50%;display:grid;place-items:center;margin:0 auto 1.5rem;font-size:2.5rem;animation:pop .6s cubic-bezier(.68,-.55,.265,1.55);}
@keyframes pop{from{transform:scale(0);}to{transform:scale(1);}}
.success h2{font-size:clamp(2rem,4vw,3rem);margin:0 0 .75rem;}
.success p{color:var(--t2);max-width:500px;margin:0 auto 2rem;}
.what-next{background:var(--bg);border:1px solid var(--brd);border-radius:4px;padding:1.25rem;text-align:left;margin-top:1.5rem;}
.what-next-lbl{font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--rb);margin-bottom:.65rem;}
.what-next ol{padding-left:1.25rem;color:var(--t2);font-size:.9rem;line-height:1.7;}

/* Footer */
.footer{background:var(--bg);border-top:1px solid var(--brd);padding-top:4rem;padding-bottom:1.5rem;margin-top:0;}
.footer-top{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:2.5rem;padding-bottom:3rem;border-bottom:1px solid var(--brd);}
@media(max-width:860px){.footer-top{grid-template-columns:1fr 1fr;}}
@media(max-width:520px){.footer-top{grid-template-columns:1fr;}}
.footer-blurb{color:var(--t3);line-height:1.6;margin-top:1rem;font-size:.88rem;}
.footer-heading{font-size:.72rem;font-weight:700;letter-spacing:.15em;text-transform:uppercase;color:var(--rb);margin-bottom:1rem;}
.footer-list{display:flex;flex-direction:column;gap:.55rem;}
.footer-list button,.footer-list a{color:var(--t2);font-size:.88rem;transition:color .2s;text-align:left;}
.footer-list button:hover,.footer-list a:hover{color:var(--rb);}
.footer-btm{display:flex;justify-content:space-between;align-items:center;padding-top:1.5rem;gap:1rem;flex-wrap:wrap;color:var(--t4);font-size:.8rem;}
.footer-legal{display:flex;gap:1.5rem;flex-wrap:wrap;}
.footer-legal a:hover{color:var(--rb);}

/* Sticky mobile CTA */
.sticky-mob{display:none;position:fixed;bottom:0;left:0;right:0;z-index:40;background:var(--bg);border-top:1px solid var(--brd);padding:.65rem;gap:.4rem;box-shadow:0 -12px 40px rgba(0,0,0,.5);}
@media(max-width:700px){.sticky-mob{display:flex;}}
.stk-btn{flex:1;display:flex;align-items:center;justify-content:center;gap:.35rem;padding:.85rem;font-weight:700;font-size:.82rem;text-transform:uppercase;letter-spacing:.05em;border-radius:3px;text-decoration:none;}
.stk-call{background:var(--r);color:#fff;}
.stk-txt{background:var(--bgr);color:#fff;border:1px solid var(--brd);}
.stk-qte{background:#fff;color:hsl(356,88%,40%);}

/* Reveal */
@media(prefers-reduced-motion:no-preference){
  .rv{opacity:0;transform:translateY(22px);transition:opacity .7s var(--E),transform .7s var(--E);}
  .rv.in{opacity:1;transform:translateY(0);}
  .rv.d1{transition-delay:.1s;}.rv.d2{transition-delay:.2s;}.rv.d3{transition-delay:.3s;}
}

/* Blog post */
.post-header{padding:4rem 0 2rem;border-bottom:1px solid var(--brd);}
.post-meta{display:flex;flex-wrap:wrap;gap:.75rem;align-items:center;margin-bottom:1.5rem;font-size:.78rem;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:var(--t3);}
.post-cat{color:var(--rb);}
.post-title{font-size:clamp(2rem,5vw,3.5rem);max-width:800px;}
.prose{max-width:720px;color:var(--t2);line-height:1.75;}
.prose h2{color:var(--t1);font-size:1.5rem;font-weight:800;margin:2rem 0 .75rem;border-bottom:1px solid var(--brd);padding-bottom:.5rem;}
.prose h3{color:var(--t1);font-size:1.2rem;font-weight:700;margin:1.5rem 0 .5rem;}
.prose p{margin:0 0 1rem;}
.prose ul,.prose ol{margin:0 0 1rem 1.5rem;}
.prose li{margin-bottom:.4rem;}
.prose ul{list-style:disc;}
.prose ol{list-style:decimal;}
.prose strong{color:var(--t1);font-weight:700;}
.prose a{color:var(--rb);text-decoration:underline;}
.prose table{width:100%;border-collapse:collapse;margin:1rem 0;font-size:.9rem;}
.prose th{background:var(--bgr);padding:.65rem 1rem;text-align:left;font-weight:700;color:var(--t1);border:1px solid var(--brd);}
.prose td{padding:.6rem 1rem;border:1px solid var(--brd);}
`;

// ── REVEAL HOOK ────────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []); // ← empty array: only runs once per page mount
}

// ── LOGO ───────────────────────────────────────────────────────
function Logo({ onClick }: { onClick: () => void }) {
  return (
    <button className="logo" onClick={onClick} aria-label="Servi Auto home">
      <div className="logo-icon">🔑</div>
      <div>
        <div className="logo-name">SERVI<span> AUTO</span></div>
        <span className="logo-sub">WE KEEP YOU GOING</span>
      </div>
    </button>
  );
}

// ── HEADER ─────────────────────────────────────────────────────
function Header({ route, go }: { route: string; go: (r: string) => void }) {
  const [open, setOpen] = useState(false);
  const links = [
    { to: "home", label: "Home" },
    { to: "services", label: "Services" },
    { to: "areas", label: "Areas" },
    { to: "blog", label: "Blog" },
    { to: "about", label: "About" },
    { to: "faqs", label: "FAQs" },
    { to: "contact", label: "Contact" },
  ];
  return (
    <>
      <header className="hdr">
        <div className="con hdr-in">
          <Logo onClick={() => go("home")} />
          <nav className="nav">
            {links.map((l) => (
              <button key={l.to} className={`nav-link ${route === l.to ? "on" : ""}`} onClick={() => go(l.to)}>{l.label}</button>
            ))}
          </nav>
          <div className="hdr-right">
            <a className="ph-compact" href="tel:+18255560026">📞 (825) 556-0026</a>
            <button className="btn btn-g" onClick={() => go("emergency")} style={{ fontSize: ".82rem", padding: ".7rem 1rem" }}>⚠ Emergency</button>
            <button className="btn btn-p" onClick={() => go("quote")}>Request Quote →</button>
            <button className="mobile-tog" onClick={() => setOpen(true)} aria-label="Menu">☰</button>
          </div>
        </div>
      </header>
      <div className={`drw-bk ${open ? "open" : ""}`} onClick={() => setOpen(false)} />
      <aside className={`drw ${open ? "open" : ""}`}>
        <button className="drw-close" onClick={() => setOpen(false)}>✕</button>
        <div className="drw-nav">
          {links.map((l) => (
            <button key={l.to} className={route === l.to ? "on" : ""} onClick={() => { go(l.to); setOpen(false); }}>{l.label}</button>
          ))}
        </div>
        <button className="btn btn-p btn-lg" style={{ width: "100%", marginBottom: ".75rem" }} onClick={() => { go("quote"); setOpen(false); }}>Request Quote →</button>
        <button className="btn btn-g btn-lg" style={{ width: "100%" }} onClick={() => { go("emergency"); setOpen(false); }}>⚠ Emergency Help</button>
        <div style={{ marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid var(--brd)" }}>
          <div style={{ display: "flex", gap: ".75rem", marginBottom: ".65rem" }}>
            <span>📞</span><a href="tel:+18255560026" style={{ fontWeight: 700 }}>+1 (825) 556-0026</a>
          </div>
          <div style={{ display: "flex", gap: ".75rem" }}>
            <span>✉</span><a href="mailto:info@serviauto.ca" style={{ fontSize: ".9rem" }}>info@serviauto.ca</a>
          </div>
        </div>
      </aside>
    </>
  );
}

// ── HOME PAGE ──────────────────────────────────────────────────
function HomePage({ go }: { go: (r: string) => void }) {
  useReveal();
  const [svcFilter, setSvcFilter] = useState("All");
  const [faqCat, setFaqCat] = useState("General");
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const cats = ["All", "Tire", "Locksmith", "Oil", "Roadside"];
  const filteredSvcs = svcFilter === "All" ? SERVICES : SERVICES.filter((s) => s.category === svcFilter);
  const currentFaqCat = FAQS.find((f) => f.cat === faqCat) || FAQS[0];

  const pillars = [
    { num: "01", name: "Mobile Tire Service", tag: "Tires · Swaps · TPMS · Repairs", blurb: "Mount, balance, swap, repair — done in your driveway with shop-quality equipment.", from: 50, ico: "⟳" },
    { num: "02", name: "Auto Locksmith", tag: "Keys · Fobs · Lockouts", blurb: "Duplicate keys, program fobs, or get back in your car — all makes & models.", from: 40, ico: "🔑" },
    { num: "03", name: "Mobile Oil Change", tag: "Full Synthetic · Carfax Reported", blurb: "Premium oil, new filter, Carfax reported. Skip the waiting room forever.", from: 90, ico: "💧" },
  ];

  const blogIcons: Record<string, string> = { "Tires": "⟳", "Oil Change": "💧", "Locksmith": "🔑" };

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="con">
          <div className="hero-grid">
            <div>
              <div className="kicker" style={{ marginBottom: "1.5rem" }}>AMVIC Licensed · Calgary &amp; Surrounding Areas</div>
              <h1 className="hero-title">
                <span className="chrome">Auto Service</span><br />
                <span className="red">That Comes</span><br />
                <span className="chrome">To You.</span>
              </h1>
              <p className="hero-sub">
                Mobile <span className="ac">tire service, auto locksmith, and oil change</span> — at your home, work, or roadside.
                Shop-quality equipment. Upfront pricing. No tow trucks.
              </p>
              <div className="hero-cta">
                <button className="btn btn-p btn-lg" onClick={() => go("quote")}>Request a Free Quote →</button>
                <a className="btn btn-g btn-lg" href="tel:+18255560026">📞 {BUSINESS.phoneDisplay}</a>
              </div>
              <div className="trust-bar">
                {["AMVIC Licensed", "Carfax Reporting", "Fully Insured", "5-Star Service"].map((t) => (
                  <div key={t} className="trust-item"><span className="dot" /> {t}</div>
                ))}
              </div>
            </div>
            <div className="hero-vis rv">
              <div className="wheel" />
              <div className="badge b1"><div className="badge-icon">🕐</div><div><div className="badge-lbl">Dispatch</div><div className="badge-val">Under 1 hr</div></div></div>
              <div className="badge b2"><div className="badge-icon">⚙</div><div><div className="badge-lbl">Services</div><div className="badge-val">17+ offered</div></div></div>
              <div className="badge b3"><div className="badge-icon">📍</div><div><div className="badge-lbl">Coverage</div><div className="badge-val">9+ cities</div></div></div>
            </div>
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <div className="brands">
        <div className="brands-title">WE SELL <span>ALL THE TOP BRANDS</span> OF TIRES</div>
        <div className="marquee">{[...TIRE_BRANDS, ...TIRE_BRANDS].map((b, i) => <span key={i} className="brand-nm">{b}</span>)}</div>
      </div>

      {/* THREE PILLARS */}
      <section className="sec">
        <div className="con">
          <div className="sec-hd rv">
            <span className="kicker">Three Pillars. One Truck.</span>
            <h2 className="sec-title"><span className="chrome">Everything your car needs,</span> <span style={{ color: "var(--r)" }}>delivered.</span></h2>
            <p className="sec-sub">Tires, locksmith, oil — plus roadside help when things go wrong. We come to you.</p>
          </div>
          <div className="pillars-grid">
            {pillars.map((p, i) => (
              <div key={p.num} className={`pillar rv d${i + 1}`} onClick={() => go("services")}>
                <div className="pillar-num">{p.num}</div>
                <div className="pillar-ico">{p.ico}</div>
                <h3 className="pillar-name">{p.name}</h3>
                <div className="pillar-tag">{p.tag}</div>
                <p className="pillar-blurb">{p.blurb}</p>
                <div className="pillar-foot">
                  <div className="pillar-price">Starting at <b>${p.from}</b></div>
                  <div className="pillar-arr">→</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="sec how">
        <div className="con">
          <div className="sec-hd rv">
            <span className="kicker">How It Works</span>
            <h2 className="sec-title"><span className="chrome">Three steps.</span> <span style={{ color: "var(--r)" }}>Zero hassle.</span></h2>
          </div>
          <div className="how-steps">
            {[
              { num: "01", ico: "📋", title: "Request a Free Quote", desc: "Tell us what you need. Takes 2 minutes. No charge to submit." },
              null,
              { num: "02", ico: "📄", title: "Get Your Secure Invoice", desc: "We review and email a Stripe invoice with exact pricing." },
              null,
              { num: "03", ico: "🚗", title: "We Come To You", desc: "Pay online or tap-to-pay on arrival. Service done on-site." },
            ].map((s, i) =>
              s === null ? (
                <div key={i} className="how-arr">→</div>
              ) : (
                <div key={s.num} className="how-step rv">
                  <div className="how-step-num">{s.num}</div>
                  <div className="how-ico">{s.ico}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              )
            )}
          </div>
          <div className="reassure rv"><b>You're not charged today.</b> Quotes are 100% free — you only pay once you've accepted an invoice.</div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="sec" id="services">
        <div className="con">
          <div className="sec-hd rv">
            <span className="kicker">Our Services</span>
            <h2 className="sec-title"><span className="chrome">Every service.</span> <span style={{ color: "var(--r)" }}>One truck.</span></h2>
          </div>
          <div className="svc-filters rv">
            {cats.map((c) => <button key={c} className={`svc-filter ${svcFilter === c ? "on" : ""}`} onClick={() => setSvcFilter(c)}>{c}</button>)}
          </div>
          <div className="svcs-grid">
            {filteredSvcs.map((s, i) => (
              <div key={s.id} className={`svc-card rv d${(i % 3) + 1}`}>
                <div className="svc-cat">{s.category}</div>
                <div className="svc-name">{s.name}</div>
                <div className="svc-desc">{s.description}</div>
                <div className="svc-foot">
                  <div>
                    <div className="svc-price"><sup>$</sup>{s.price}</div>
                    {s.priceNote && <span className="svc-price-note">{s.priceNote}</span>}
                  </div>
                  <div className="svc-ico">{s.icon}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <button className="btn btn-p btn-lg" onClick={() => go("quote")}>Request a Quote →</button>
          </div>
        </div>
      </section>

      {/* AREAS */}
      <section className="sec" style={{ background: "var(--bgc)", borderTop: "1px solid var(--brd)", borderBottom: "1px solid var(--brd)" }}>
        <div className="con">
          <div className="areas-wrap">
            <div className="map-vis rv">
              <div className="map-ring r3" /><div className="map-ring r2" /><div className="map-ring r1" />
              <div className="map-pin">📍</div>
              <div className="map-lbl chrome">CALGARY</div>
            </div>
            <div>
              <span className="kicker">Service Area</span>
              <h2 className="sec-title" style={{ marginTop: ".75rem" }}><span className="chrome">Calgary</span> <span style={{ color: "var(--r)" }}>&amp; beyond.</span></h2>
              <p className="sec-sub">Proudly serving Calgary and 8+ surrounding communities within 60 km.</p>
              <div className="area-chips">
                {SERVICE_AREAS.map((a) => (
                  <div key={a} className="area-chip" onClick={() => go("quote")}><span className="pin">📍</span>{a}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="sec">
        <div className="con">
          <div className="sec-hd rv">
            <span className="kicker">What People Say</span>
            <h2 className="sec-title"><span className="chrome">Real calls.</span> <span style={{ color: "var(--r)" }}>Real reviews.</span></h2>
          </div>
          <div className="testi-grid">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className={`testi rv d${(i % 3) + 1}`}>
                <div className="testi-stars">{"★".repeat(t.stars)}</div>
                <p className="testi-text">"{t.text}"</p>
                <div className="testi-name">{t.name}</div>
                <div className="testi-city">{t.city}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ PREVIEW */}
      <section className="sec" style={{ background: "var(--bgc)", borderTop: "1px solid var(--brd)" }}>
        <div className="con">
          <div className="sec-hd rv">
            <span className="kicker">FAQs</span>
            <h2 className="sec-title"><span className="chrome">Questions?</span> <span style={{ color: "var(--r)" }}>Answered.</span></h2>
          </div>
          <div className="faq-cats rv">
            {FAQS.map((f) => <button key={f.cat} className={`faq-cat ${faqCat === f.cat ? "on" : ""}`} onClick={() => { setFaqCat(f.cat); setFaqOpen(null); }}>{f.cat}</button>)}
          </div>
          <div className="faq-list">
            {currentFaqCat.items.map((item, i) => (
              <div key={i} className={`faq-item rv ${faqOpen === i ? "op" : ""}`}>
                <button className="faq-q" onClick={() => setFaqOpen(faqOpen === i ? null : i)}>
                  <span>{item.q}</span><span className="faq-ico">▾</span>
                </button>
                <div className="faq-a"><div className="faq-a-in">{item.a}</div></div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <button className="btn btn-g" onClick={() => go("faqs")}>View all FAQs →</button>
          </div>
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section className="sec">
        <div className="con">
          <div className="sec-hd rv">
            <span className="kicker">Latest Tips</span>
            <h2 className="sec-title"><span className="chrome">Calgary driver</span> <span style={{ color: "var(--r)" }}>guides.</span></h2>
          </div>
          <div className="blog-grid">
            {BLOG_POSTS.map((p, i) => (
              <div key={p.slug} className={`blog-card rv d${i + 1}`} onClick={() => go(`blog:${p.slug}`)}>
                <div className="blog-img">{blogIcons[p.category] || "📝"}</div>
                <div className="blog-body">
                  <div className="blog-meta"><span className="blog-cat">{p.category}</span><span>{p.date}</span><span>{p.readTime} read</span></div>
                  <div className="blog-title">{p.title}</div>
                  <div className="blog-exc">{p.excerpt}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="cta-band">
        <div className="con cta-in">
          <div>
            <div className="cta-title">Ready to roll?<br />Get a quote in 2 minutes.</div>
            <div className="cta-sub">No charge to submit. Response within one business hour.</div>
          </div>
          <div className="cta-acts">
            <button className="btn btn-w btn-lg" onClick={() => go("quote")}>Request Quote →</button>
            <a className="btn btn-g btn-lg" href="tel:+18255560026">📞 Call Now</a>
          </div>
        </div>
      </section>
    </>
  );
}

// ── QUOTE FORM (MULTI-STEP, WIRED TO API) ─────────────────────
function QuotePage({ go }: { go: (r: string) => void }) {
  useReveal();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [apiError, setApiError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileRef = useRef<HTMLInputElement>(null);

  const [data, setData] = useState({
    service: "", serviceName: "",
    year: "", make: "", model: "",
    tireSize: "", tireTier: "", photoName: "",
    name: "", email: "", phone: "",
    mailingAddr: "", sameAddr: true, installAddr: "",
    preferredContact: "phone", preferredTime: "asap",
    notes: "",
    website_url: "", // honeypot
  });

  const steps = ["Service", "Vehicle", "Details", "Contact", "Review"];

  const svcOptions = [
    { id: "tire-swap-rims", name: "Tire Swap", desc: "Winter ↔ summer swap", ico: "⟳" },
    { id: "full-changeover-balance", name: "Full Changeover + Balance", desc: "Mount & balance 4 tires", ico: "⊙" },
    { id: "single-tire-changeover", name: "Single Tire", desc: "One tire changed", ico: "⊙" },
    { id: "4-tire-balance", name: "Balance Only", desc: "Vibration fix", ico: "⟳" },
    { id: "tire-repair", name: "Tire Repair", desc: "Plug or patch", ico: "⚙" },
    { id: "tpms-install", name: "TPMS Install", desc: "Sensor programming", ico: "◎" },
    { id: "key-fob-duplication", name: "Key Duplication", desc: "Spare key/fob", ico: "🔑" },
    { id: "car-lockout", name: "Lockout Service", desc: "Damage-free entry", ico: "🔓" },
    { id: "oil-change", name: "Oil Change", desc: "Full synthetic, Carfax", ico: "💧" },
    { id: "battery-boost-fuel", name: "Battery / Fuel", desc: "Emergency help", ico: "⚡" },
    { id: "flat-tire-roadside", name: "Flat Tire (Roadside)", desc: "Emergency flat fix", ico: "⚠" },
    { id: "battery-replacement", name: "Battery Replacement", desc: "Supply & install", ico: "⚡" },
  ];

  // Services that REQUIRE vehicle year/make/model
  const vehicleRequiredServices = ["tire-swap-rims","full-changeover-balance","single-tire-changeover","4-tire-balance","tire-repair","tpms-install","key-fob-duplication","key-fob-generation","oil-change"];
  const vehicleRequired = vehicleRequiredServices.includes(data.service);
  const isTire = ["tire-swap-rims","full-changeover-balance","single-tire-changeover","4-tire-balance","tire-repair","tpms-install"].includes(data.service);
  const years = Array.from({ length: 30 }, (_, i) => String(2026 - i));
  const makes = ["Toyota","Honda","Ford","Chevrolet","Nissan","Hyundai","Kia","Volkswagen","Mazda","Subaru","BMW","Mercedes-Benz","Audi","Jeep","Dodge","GMC","Ram","Lexus","Acura","Tesla","Other"];

  // Email regex — proper RFC-compliant check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  // Phone — strip all non-digits, must be 10+ digits (NA format)
  const cleanPhone = (p: string) => p.replace(/\D/g, "");

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (step === 0 && !data.service) e.service = "Please choose a service.";
    if (step === 1 && vehicleRequired) {
      if (!data.year) e.year = "Required for this service";
      if (!data.make) e.make = "Required for this service";
      if (!data.model.trim()) e.model = "Required for this service";
    }
    if (step === 3) {
      if (data.name.trim().length < 2) e.name = "Please enter your full name";
      const digits = cleanPhone(data.phone);
      if (digits.length < 10) e.phone = "Enter a valid 10-digit phone number";
      if (!emailRegex.test(data.email.trim())) e.email = "Enter a valid email address (e.g. you@gmail.com)";
      if (data.mailingAddr.trim().length < 5) e.mailingAddr = "Enter your full address including city";
      if (!data.sameAddr && !data.installAddr?.trim()) e.installAddr = "Enter the address where we should come";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validate()) setStep((s) => Math.min(s + 1, 4)); };
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  // ── REAL API CALL ────────────────────────────────────────────
  const submit = async () => {
    if (!validate()) return;
    setSubmitting(true);
    setApiError("");

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data }),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        const body = await res.json();
        setApiError(body.error || "Something went wrong. Please call us at (825) 556-0026.");
      }
    } catch {
      setApiError("Network error. Please call us at (825) 556-0026.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) return (
    <section className="sec">
      <div className="con">
        <div className="form-wrap">
          <div className="success">
            <div className="success-ico">✓</div>
            <h2 className="sec-title" style={{ textTransform: "uppercase", fontStyle: "italic", fontFamily: "var(--D)" }}>Quote Received!</h2>
            <p>Thanks, <strong>{data.name.split(" ")[0]}</strong>! We have your request for <strong>{data.serviceName}</strong>. You'll hear from us within one business hour at <strong>{data.preferredContact === "email" ? data.email : data.phone}</strong>.</p>
            <div className="what-next">
              <div className="what-next-lbl">What happens next</div>
              <ol>
                <li>We review your request and confirm availability.</li>
                <li>You receive a secure Stripe invoice with exact pricing — no surprises.</li>
                <li>Pay online or tap-to-pay when we arrive. Service completed on-site.</li>
              </ol>
            </div>
            <div style={{ display: "flex", gap: ".75rem", justifyContent: "center", flexWrap: "wrap", marginTop: "2rem" }}>
              <button className="btn btn-p btn-lg" onClick={() => go("home")}>Back to Home</button>
              <button className="btn btn-g btn-lg" onClick={() => go("services")}>Browse Services</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <section className="sec">
      <div className="con">
        <div className="sec-hd" style={{ marginBottom: "2rem" }}>
          <span className="kicker">Request a Quote</span>
          <h1 className="sec-title"><span className="chrome">Zero charge.</span> <span style={{ color: "var(--r)" }}>Quick answers.</span></h1>
          <p className="sec-sub">Takes 2 minutes. We respond within one business hour. <strong style={{ color: "white" }}>You will not be charged today.</strong></p>
        </div>

        <div className="form-wrap">
          {/* Hidden honeypot */}
          <input type="text" name="website_url" value={data.website_url} onChange={(e) => setData({ ...data, website_url: e.target.value })} style={{ display: "none" }} tabIndex={-1} aria-hidden="true" />

          {/* Steps bar */}
          <div className="steps-bar">
            {steps.map((s, i) => (
              <React.Fragment key={i}>
                <div className={`step-dot ${i === step ? "ac" : ""} ${i < step ? "dn" : ""}`}>
                  <div className="step-cir">{i < step ? "✓" : i + 1}</div>
                  <div className="step-lbl">{s}</div>
                </div>
                {i < steps.length - 1 && <div className={`step-line ${i < step ? "dn" : ""}`} />}
              </React.Fragment>
            ))}
          </div>

          {/* STEP 0 — Service */}
          {step === 0 && (
            <div>
              <h3 style={{ fontFamily: "var(--D)", fontStyle: "italic", textTransform: "uppercase", fontSize: "1.5rem", marginBottom: "1rem" }}>What do you need?</h3>
              <div className="svc-picker">
                {svcOptions.map((s) => (
                  <button key={s.id} type="button" className={`svc-pick ${data.service === s.id ? "sel" : ""}`}
                    onClick={() => setData({ ...data, service: s.id, serviceName: s.name })}>
                    <div className="svc-pick-hd">
                      <div className="svc-pick-ico">{s.ico}</div>
                      <div><div className="svc-pick-name">{s.name}</div><div className="svc-pick-desc">{s.desc}</div></div>
                    </div>
                  </button>
                ))}
              </div>
              {errors.service && <div className="ferr" style={{ marginTop: ".75rem" }}>{errors.service}</div>}
            </div>
          )}

          {/* STEP 1 — Vehicle */}
          {step === 1 && (
            <div>
              <h3 style={{ fontFamily: "var(--D)", fontStyle: "italic", textTransform: "uppercase", fontSize: "1.5rem", marginBottom: ".25rem" }}>Your Vehicle</h3>
              {!vehicleRequired && <p style={{ color: "var(--t3)", fontSize: ".85rem", marginBottom: "1rem" }}>Optional for this service — helps us prepare.</p>}
              <div className="row2">
                <div className="fld">
                  <label className="lbl">Year {vehicleRequired && <span className="req">*</span>}</label>
                  <select className="sel" value={data.year} onChange={(e) => setData({ ...data, year: e.target.value })}>
                    <option value="">Select year</option>
                    {years.map((y) => <option key={y} value={y}>{y}</option>)}
                  </select>
                  {errors.year && <div className="ferr">{errors.year}</div>}
                </div>
                <div className="fld">
                  <label className="lbl">Make {vehicleRequired && <span className="req">*</span>}</label>
                  <select className="sel" value={data.make} onChange={(e) => setData({ ...data, make: e.target.value })}>
                    <option value="">Select make</option>
                    {makes.map((m) => <option key={m} value={m}>{m}</option>)}
                  </select>
                  {errors.make && <div className="ferr">{errors.make}</div>}
                </div>
              </div>
              <div className="fld">
                <label className="lbl">Model {vehicleRequired && <span className="req">*</span>}</label>
                <input className="inp" type="text" value={data.model} onChange={(e) => setData({ ...data, model: e.target.value })} placeholder="e.g. Civic, F-150, RAV4" />
                {errors.model && <div className="ferr">{errors.model}</div>}
              </div>
            </div>
          )}

          {/* STEP 2 — Details */}
          {step === 2 && (
            <div>
              <h3 style={{ fontFamily: "var(--D)", fontStyle: "italic", textTransform: "uppercase", fontSize: "1.5rem", marginBottom: "1rem" }}>Specifics</h3>
              {isTire && (
                <>
                  <div className="fld">
                    <label className="lbl">Tire size (if known)</label>
                    <input className="inp" type="text" value={data.tireSize} onChange={(e) => setData({ ...data, tireSize: e.target.value })} placeholder="e.g. 225/65R17" />
                  </div>
                  <div className="fld">
                    <label className="lbl">Tire preference</label>
                    <select className="sel" value={data.tireTier} onChange={(e) => setData({ ...data, tireTier: e.target.value })}>
                      <option value="">No preference / not sure</option>
                      <option value="budget">Budget-friendly</option>
                      <option value="mid">Mid-range</option>
                      <option value="premium">Premium</option>
                      <option value="all-season">All-season</option>
                      <option value="winter">Winter / snow</option>
                      <option value="performance">Performance</option>
                    </select>
                  </div>
                  <div className="fld">
                    <label className="lbl">Photo of current tires (optional)</label>
                    <div className="upload-zone" onClick={() => fileRef.current?.click()} onKeyDown={(e) => e.key === "Enter" && fileRef.current?.click()} tabIndex={0} role="button">
                      <span>📷</span>
                      <span className="upload-zone-txt">{data.photoName || "Upload photo — helps us quote accurately"}</span>
                      <input ref={fileRef} type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) setData({ ...data, photoName: f.name }); }} style={{ display: "none" }} />
                    </div>
                  </div>
                </>
              )}
              <div className="fld">
                <label className="lbl">Additional notes</label>
                <textarea className="ta" value={data.notes} onChange={(e) => setData({ ...data, notes: e.target.value })} placeholder="Symptoms, preferences, parking notes, anything else we should know..." />
              </div>
            </div>
          )}

          {/* STEP 3 — Contact */}
          {step === 3 && (
            <div>
              <h3 style={{ fontFamily: "var(--D)", fontStyle: "italic", textTransform: "uppercase", fontSize: "1.5rem", marginBottom: "1rem" }}>How We Reach You</h3>
              <div className="fld">
                <label className="lbl">Full name <span className="req">*</span></label>
                <input className="inp" type="text" value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} placeholder="Jane Smith" />
                {errors.name && <div className="ferr">{errors.name}</div>}
              </div>
              <div className="row2">
                <div className="fld">
                  <label className="lbl">Phone <span className="req">*</span></label>
                  <input className="inp" type="tel" value={data.phone} onChange={(e) => setData({ ...data, phone: e.target.value })} placeholder="(403) 555-0199" />
                  {errors.phone && <div className="ferr">{errors.phone}</div>}
                </div>
                <div className="fld">
                  <label className="lbl">Email <span className="req">*</span></label>
                  <input className="inp" type="email" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} placeholder="you@email.com" />
                  {errors.email && <div className="ferr">{errors.email}</div>}
                </div>
              </div>
              <div className="fld">
                <label className="lbl">Mailing address <span className="req">*</span></label>
                <input className="inp" type="text" value={data.mailingAddr} onChange={(e) => setData({ ...data, mailingAddr: e.target.value })} placeholder="123 Main St, Calgary, AB T2X 1A1" />
                {errors.mailingAddr && <div className="ferr">{errors.mailingAddr}</div>}
              </div>
              <label className="chk">
                <input type="checkbox" checked={data.sameAddr} onChange={(e) => setData({ ...data, sameAddr: e.target.checked })} />
                <div className="chk-box">{data.sameAddr ? "✓" : ""}</div>
                <span className="chk-lbl">Installation address is the same as mailing address</span>
              </label>
              {!data.sameAddr && (
                <div className="fld" style={{ marginTop: "1rem" }}>
                  <label className="lbl">Installation address <span className="req">*</span></label>
                  <input className="inp" type="text" value={data.installAddr} onChange={(e) => setData({ ...data, installAddr: e.target.value })} placeholder="Where should we come?" />
                  {errors.installAddr && <div className="ferr">{errors.installAddr}</div>}
                </div>
              )}
              <div className="row2" style={{ marginTop: "1rem" }}>
                <div className="fld">
                  <label className="lbl">Preferred contact</label>
                  <select className="sel" value={data.preferredContact} onChange={(e) => setData({ ...data, preferredContact: e.target.value })}>
                    <option value="phone">Phone call</option>
                    <option value="text">Text message</option>
                    <option value="email">Email</option>
                  </select>
                </div>
                <div className="fld">
                  <label className="lbl">Preferred time</label>
                  <select className="sel" value={data.preferredTime} onChange={(e) => setData({ ...data, preferredTime: e.target.value })}>
                    <option value="asap">ASAP</option>
                    <option value="morning">Morning (7am–12pm)</option>
                    <option value="afternoon">Afternoon (12–5pm)</option>
                    <option value="evening">Evening (5–8pm)</option>
                    <option value="weekend">Weekend only</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4 — Review */}
          {step === 4 && (
            <div>
              <h3 style={{ fontFamily: "var(--D)", fontStyle: "italic", textTransform: "uppercase", fontSize: "1.5rem", marginBottom: "1rem" }}>Review &amp; Submit</h3>
              <div className="review-list">
                {[
                  ["Service", data.serviceName],
                  ["Vehicle", `${data.year} ${data.make} ${data.model}`],
                  data.tireSize ? ["Tire size", data.tireSize] : null,
                  data.tireTier ? ["Tire preference", data.tireTier] : null,
                  data.photoName ? ["Photo", data.photoName] : null,
                  ["Name", data.name],
                  ["Phone", data.phone],
                  ["Email", data.email],
                  ["Install at", data.sameAddr ? data.mailingAddr : data.installAddr],
                  ["Best time", data.preferredTime],
                  ["Contact via", data.preferredContact],
                  data.notes ? ["Notes", data.notes] : null,
               ].filter((x): x is [string, string] => Array.isArray(x)).map(([k, v], i) => (
                  <div key={i} className="review-row">
                    <div className="review-key">{k}</div>
                    <div className="review-val">{v}</div>
                  </div>
                ))}
              </div>
              <div className="warn-box">
                <span className="wico">🔒</span>
                <div><strong style={{ color: "white" }}>You are not charged today.</strong> We review your request and send a secure Stripe invoice with exact pricing. Nothing happens without your approval.</div>
              </div>
              {apiError && (
                <div className="warn-box" style={{ marginTop: "1rem", borderColor: "var(--r)", background: "rgba(228,6,19,.08)" }}>
                  <span className="wico">⚠</span><div style={{ color: "var(--t1)" }}>{apiError}</div>
                </div>
              )}
            </div>
          )}

          {/* Navigation */}
          <div className={`form-acts ${step === 0 ? "end" : ""}`}>
            {step > 0 && <button className="btn btn-g" type="button" onClick={prev}>← Back</button>}
            {step < 4 ? (
              <button className="btn btn-p" type="button" onClick={next}>Continue →</button>
            ) : (
              <button className="btn btn-p btn-lg" type="button" onClick={submit} disabled={submitting} style={{ opacity: submitting ? .7 : 1 }}>
                {submitting ? "Submitting…" : "Submit Request ✉"}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── OTHER PAGES (About, Services, FAQs, Contact, Emergency, Blog) ─
function ServicesPage({ go }: { go: (r: string) => void }) {
  useReveal();
  const [filter, setFilter] = useState("All");
  const cats = ["All", "Tire", "Locksmith", "Oil", "Roadside"];
  const filtered = filter === "All" ? SERVICES : SERVICES.filter((s) => s.category === filter);
  return (
    <>
      <section className="sec" style={{ paddingTop: "3rem", paddingBottom: "2rem" }}>
        <div className="con">
          <div className="sec-hd rv">
            <span className="kicker">Our Services</span>
            <h1 className="sec-title"><span className="chrome">Every service.</span> <span style={{ color: "var(--r)" }}>One truck.</span></h1>
            <p className="sec-sub">17+ services across tires, locksmith, oil, and roadside. Prices shown are typical base rates — your quote reflects exact vehicle & location.</p>
          </div>
          <div className="svc-filters rv">{cats.map((c) => <button key={c} className={`svc-filter ${filter === c ? "on" : ""}`} onClick={() => setFilter(c)}>{c}</button>)}</div>
          <div className="svcs-grid">
            {filtered.map((s, i) => (
              <div key={s.id} className={`svc-card rv d${(i % 3) + 1}`}>
                <div className="svc-cat">{s.category}</div>
                <div className="svc-name">{s.name}</div>
                <div className="svc-desc">{s.description}</div>
                <div className="svc-foot">
                  <div><div className="svc-price"><sup>$</sup>{s.price}</div>{s.priceNote && <span className="svc-price-note">{s.priceNote}</span>}</div>
                  <div className="svc-ico">{s.icon}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="cta-band"><div className="con cta-in">
        <div><div className="cta-title">Ready to book?</div><div className="cta-sub">Free quote, 2 minutes, no charge today.</div></div>
        <div className="cta-acts"><button className="btn btn-w btn-lg" onClick={() => go("quote")}>Request Quote →</button><a className="btn btn-g btn-lg" href="tel:+18255560026">📞 Call Now</a></div>
      </div></section>
    </>
  );
}

function AboutPage({ go }: { go: (r: string) => void }) {
  useReveal();
  const vals = [
    { ico: "🏆", t: "AMVIC Licensed", d: "Fully licensed & insured in Alberta." },
    { ico: "📋", t: "Carfax Reported", d: "Every service logged to vehicle history." },
    { ico: "⚡", t: "Fast Response", d: "Under 1-hour dispatch inside Calgary." },
    { ico: "💰", t: "Upfront Pricing", d: "Quote first. No surprises at the driveway." },
  ];
  return (
    <>
      <section className="sec">
        <div className="con">
          <div className="about-grid">
            <div className="rv">
              <span className="kicker">About Servi Auto</span>
              <h1 className="sec-title" style={{ marginTop: ".75rem" }}><span className="chrome">A Calgary mobile shop</span><br /><span style={{ color: "var(--r)" }}>built on convenience.</span></h1>
              <p style={{ color: "var(--t2)", fontSize: "1.03rem", marginBottom: "1.25rem", lineHeight: 1.6 }}>
                Servi Auto was founded with one belief: you shouldn't have to rearrange your day — or tow your car — for routine auto service. We bring professional-grade tools, AMVIC-licensed technicians, and transparent pricing to your driveway, office lot, or roadside.
              </p>
              <p style={{ color: "var(--t2)", fontSize: "1.03rem", marginBottom: "1.25rem", lineHeight: 1.6 }}>
                Three service pillars, one trusted crew: <strong style={{ color: "white" }}>mobile tire work, auto locksmith, and mobile oil change</strong>, plus emergency roadside help. Every job is Carfax-reported so your vehicle history stays tight.
              </p>
              <div className="vals-grid">{vals.map((v) => (
                <div key={v.t} className="val"><div className="val-ico">{v.ico}</div><div className="val-title">{v.t}</div><div className="val-desc">{v.d}</div></div>
              ))}</div>
              <div style={{ display: "flex", gap: ".75rem", marginTop: "2rem", flexWrap: "wrap" }}>
                <button className="btn btn-p btn-lg" onClick={() => go("quote")}>Get a Quote →</button>
                <button className="btn btn-g btn-lg" onClick={() => go("services")}>See Services</button>
              </div>
            </div>
            <div className="about-vis rv"><div className="about-vis-inner"><span>SA</span></div></div>
          </div>
        </div>
      </section>
      <section className="cta-band"><div className="con cta-in">
        <div><div className="cta-title">We keep you going.</div><div className="cta-sub">Home, work, or roadside — we come to you.</div></div>
        <div className="cta-acts"><button className="btn btn-w btn-lg" onClick={() => go("quote")}>Request Quote →</button></div>
      </div></section>
    </>
  );
}

function FaqsPage({ go }: { go: (r: string) => void }) {
  useReveal();
  const [cat, setCat] = useState("General");
  const [open, setOpen] = useState<number | null>(null);
  const cur = FAQS.find((f) => f.cat === cat) || FAQS[0];
  return (
    <section className="sec">
      <div className="con">
        <div className="sec-hd rv">
          <span className="kicker">FAQs</span>
          <h1 className="sec-title"><span className="chrome">Questions?</span> <span style={{ color: "var(--r)" }}>Answered.</span></h1>
        </div>
        <div className="faq-cats rv">{FAQS.map((f) => <button key={f.cat} className={`faq-cat ${cat === f.cat ? "on" : ""}`} onClick={() => { setCat(f.cat); setOpen(null); }}>{f.cat}</button>)}</div>
        <div className="faq-list">
          {cur.items.map((item, i) => (
            <div key={i} className={`faq-item rv ${open === i ? "op" : ""}`}>
              <button className="faq-q" onClick={() => setOpen(open === i ? null : i)}><span>{item.q}</span><span className="faq-ico">▾</span></button>
              <div className="faq-a"><div className="faq-a-in">{item.a}</div></div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
          <p style={{ color: "var(--t2)", marginBottom: "1rem" }}>Still have questions? We're happy to help.</p>
          <div style={{ display: "flex", gap: ".75rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a className="btn btn-p btn-lg" href="tel:+18255560026">📞 Call Us</a>
            <button className="btn btn-g btn-lg" onClick={() => go("contact")}>Send a Message</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactPage({ go }: { go: (r: string) => void }) {
  useReveal();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [apiErr, setApiErr] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errs, setErrs] = useState<Record<string,string>>({});
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const v: Record<string,string> = {};
    if (form.name.trim().length < 2) v.name = "Please enter your name";
    if (!emailRegex.test(form.email.trim())) v.email = "Enter a valid email address";
    if (form.message.trim().length < 10) v.message = "Please write at least a sentence";
    setErrs(v);
    if (Object.keys(v).length > 0) return;

    setSending(true);
    setApiErr("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name.trim(), email: form.email.trim(), message: form.message.trim() }),
      });
      if (res.ok) {
        setSent(true);
      } else {
        const body = await res.json();
        setApiErr(body.error || "Something went wrong. Please email info@serviauto.ca directly.");
      }
    } catch {
      setApiErr("Network error. Please email info@serviauto.ca directly.");
    } finally {
      setSending(false);
    }
  };
  return (
    <section className="sec">
      <div className="con">
        <div className="sec-hd rv"><span className="kicker">Contact</span><h1 className="sec-title"><span className="chrome">Drop us a line.</span> <span style={{ color: "var(--r)" }}>We reply fast.</span></h1></div>
        <div className="contact-grid">
          <div className="contact-card rv">
            <h3 style={{ fontFamily: "var(--D)", fontStyle: "italic", textTransform: "uppercase", fontSize: "1.4rem", marginBottom: "1rem" }}>Direct Contact</h3>
            {[
              { ico: "📞", lbl: "Phone / Text", val: "(825) 556-0026", href: "tel:+18255560026" },
              { ico: "✉", lbl: "Email", val: "info@serviauto.ca", href: "mailto:info@serviauto.ca" },
              { ico: "📍", lbl: "Based in", val: "Calgary, Alberta", href: null },
              { ico: "🕐", lbl: "Hours", val: "Daily 7am – 8pm", href: null },
            ].map((m) => (
              <div key={m.lbl} className="contact-meth">
                <div className="contact-ico">{m.ico}</div>
                <div><div className="contact-lbl">{m.lbl}</div>
                  {m.href ? <a href={m.href} className="contact-val" style={{ textDecoration: "none" }}>{m.val}</a>
                    : <div className="contact-val">{m.val}</div>}</div>
              </div>
            ))}
          </div>
          <div className="form-wrap rv" style={{ margin: 0 }}>
            {sent ? (
              <div className="success">
                <div className="success-ico">✓</div>
                <h2 style={{ fontFamily: "var(--D)", fontStyle: "italic", textTransform: "uppercase" }}>Message sent!</h2>
                <p>Thanks, {form.name}! We'll reply within one business day.</p>
                <button className="btn btn-g" onClick={() => { setSent(false); setForm({ name: "", email: "", message: "" }); }}>Send another</button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <h3 style={{ fontFamily: "var(--D)", fontStyle: "italic", textTransform: "uppercase", fontSize: "1.4rem", marginBottom: "1.25rem" }}>Send a Message</h3>
                {apiErr && <div className="warn-box" style={{ marginBottom: "1rem", borderColor: "var(--r)", background: "rgba(228,6,19,.08)" }}><span className="wico">⚠</span><div style={{ color: "var(--t1)" }}>{apiErr}</div></div>}
                <div className="fld">
                  <label className="lbl">Name <span className="req">*</span></label>
                  <input className="inp" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jane Smith" />
                  {errs.name && <div className="ferr">{errs.name}</div>}
                </div>
                <div className="fld">
                  <label className="lbl">Email <span className="req">*</span></label>
                  <input className="inp" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" />
                  {errs.email && <div className="ferr">{errs.email}</div>}
                </div>
                <div className="fld">
                  <label className="lbl">Message <span className="req">*</span></label>
                  <textarea className="ta" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="How can we help?" />
                  {errs.message && <div className="ferr">{errs.message}</div>}
                </div>
                <button type="submit" className="btn btn-p btn-lg" style={{ width: "100%", opacity: sending ? .7 : 1 }} disabled={sending}>{sending ? "Sending…" : "Send Message ✉"}</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function EmergencyPage({ go }: { go: (r: string) => void }) {
  useReveal();
  const items = [
    { ico: "⚠", name: "Flat Tire", price: "From $80", desc: "Roadside plug, patch, or spare install." },
    { ico: "⚡", name: "Dead Battery / Fuel", price: "From $60", desc: "Boost or fuel delivery to your location." },
    { ico: "🔓", name: "Locked Out", price: "From $40", desc: "Damage-free entry — all vehicle types." },
  ];
  return (
    <>
      <section className="emergency-hero">
        <div className="con">
          <div style={{ fontSize: "3.5rem", marginBottom: ".5rem" }}>⚠</div>
          <h1 className="em-title"><span style={{ color: "var(--r)" }}>Need help</span> <span className="chrome">NOW?</span></h1>
          <p style={{ color: "var(--t2)", fontSize: "1.1rem", maxWidth: 580, margin: "0 auto 1.5rem" }}>Flat tire. Dead battery. Locked out. Out of gas. We dispatch fast — inside Calgary typically within 45 minutes.</p>
          <a href="tel:+18255560026" className="em-call">📞 Call (825) 556-0026</a>
          <div style={{ marginTop: ".75rem" }}>
            <a href="sms:+18255560026&body=Hi Servi Auto, I need emergency help." className="btn btn-g btn-lg">💬 Text Us Your Location</a>
          </div>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: "3rem" }}>
        <div className="con">
          <div className="sec-hd rv"><span className="kicker">Roadside Services</span><h2 className="sec-title"><span className="chrome">Common emergencies</span> <span style={{ color: "var(--r)" }}>we handle.</span></h2></div>
          <div className="em-grid">
            {items.map((item) => (
              <div key={item.name} className="em-card rv">
                <div className="em-ico">{item.ico}</div>
                <div className="em-name">{item.name}</div>
                <div className="em-price" style={{ color: "var(--rb)", fontWeight: 800, marginBottom: ".25rem" }}>{item.price}</div>
                <div style={{ color: "var(--t2)", fontSize: ".9rem" }}>{item.desc}</div>
              </div>
            ))}
          </div>
          <div className="warn-box" style={{ marginTop: "2rem" }}>
            <span className="wico">💳</span>
            <div><strong style={{ color: "white" }}>Payment note:</strong> Emergency dispatch requires payment before arrival. You'll receive a secure Stripe invoice by text/email within minutes of your call.</div>
          </div>
        </div>
      </section>
    </>
  );
}

function BlogPage({ go }: { go: (r: string) => void }) {
  useReveal();
  const icons: Record<string, string> = { Tires: "⟳", "Oil Change": "💧", Locksmith: "🔑" };
  return (
    <section className="sec">
      <div className="con">
        <div className="sec-hd rv"><span className="kicker">Tips &amp; Guides</span><h1 className="sec-title"><span className="chrome">Calgary driver</span> <span style={{ color: "var(--r)" }}>knowledge base.</span></h1><p className="sec-sub">Tire timing, oil change guides, locksmith tips — written for Alberta drivers.</p></div>
        <div className="blog-grid">
          {BLOG_POSTS.map((p, i) => (
            <div key={p.slug} className={`blog-card rv d${i + 1}`} onClick={() => go(`blog:${p.slug}`)}>
              <div className="blog-img">{icons[p.category] || "📝"}</div>
              <div className="blog-body">
                <div className="blog-meta"><span className="blog-cat">{p.category}</span><span>{p.date}</span><span>{p.readTime} read</span></div>
                <div className="blog-title">{p.title}</div>
                <div className="blog-exc">{p.excerpt}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BlogPostPage({ slug, go }: { slug: string; go: (r: string) => void }) {
  useReveal();
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return (
    <section className="sec"><div className="con" style={{ textAlign: "center" }}>
      <h1 className="sec-title">Post not found</h1>
      <button className="btn btn-p btn-lg" onClick={() => go("blog")}>← Back to Blog</button>
    </div></section>
  );

  // Proper markdown renderer
  const renderMd = (md: string): string => {
    let html = md
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") // escape HTML
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/^## (.+)$/gm, "§H2§$1§/H2§")
      .replace(/^### (.+)$/gm, "§H3§$1§/H3§")
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

    // Tables
    html = html.replace(/(\|.+\|\n)+/g, (block) => {
      const rows = block.trim().split("\n").filter((r) => !r.match(/^\|[-| ]+\|$/));
      if (rows.length === 0) return "";
      const [head, ...body] = rows;
      const th = head.split("|").filter(Boolean).map((c) => `<th>${c.trim()}</th>`).join("");
      const trs = body.map((r) => `<tr>${r.split("|").filter(Boolean).map((c) => `<td>${c.trim()}</td>`).join("")}</tr>`).join("");
      return `<table><thead><tr>${th}</tr></thead><tbody>${trs}</tbody></table>`;
    });

    // Lists
    html = html.replace(/(^- .+\n?)+/gm, (block) => {
      const items = block.trim().split("\n").map((l) => `<li>${l.replace(/^- /, "")}</li>`).join("");
      return `<ul>${items}</ul>`;
    });
    html = html.replace(/(^\d+\. .+\n?)+/gm, (block) => {
      const items = block.trim().split("\n").map((l) => `<li>${l.replace(/^\d+\. /, "")}</li>`).join("");
      return `<ol>${items}</ol>`;
    });

    // Headings and paragraphs
    html = html
      .replace(/§H2§(.+?)§\/H2§/g, "<h2>$1</h2>")
      .replace(/§H3§(.+?)§\/H3§/g, "<h3>$1</h3>")
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => (p.startsWith("<") ? p : `<p>${p}</p>`))
      .join("\n");

    return html;
  };

  return (
    <>
      <section className="post-header" style={{ borderBottom: "1px solid var(--brd)", paddingBottom: "2rem" }}>
        <div className="con">
          <button className="btn btn-g" onClick={() => go("blog")} style={{ marginBottom: "1.5rem" }}>← Back to Blog</button>
          <div className="post-meta rv"><span className="post-cat">{post.category}</span><span>{post.date}</span><span>{post.readTime} read</span></div>
          <h1 className="sec-title rv" style={{ maxWidth: 820 }}>{post.title}</h1>
          <p style={{ color: "var(--t2)", marginTop: "1rem", fontSize: "1.1rem", maxWidth: 680 }} className="rv">{post.excerpt}</p>
        </div>
      </section>
      <section className="sec">
        <div className="con">
          <div className="prose rv" dangerouslySetInnerHTML={{ __html: renderMd(post.content || "") }} />
          <div style={{ marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid var(--brd)" }}>
            <div style={{ display: "flex", gap: ".75rem", flexWrap: "wrap" }}>
              <button className="btn btn-p btn-lg" onClick={() => go("quote")}>Request a Quote →</button>
              <button className="btn btn-g btn-lg" onClick={() => go("blog")}>More Articles</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// ── FOOTER ─────────────────────────────────────────────────────
function Footer({ go }: { go: (r: string) => void }) {
  return (
    <footer className="footer">
      <div className="con">
        <div className="footer-top">
          <div>
            <Logo onClick={() => go("home")} />
            <p className="footer-blurb">Calgary's AMVIC-licensed mobile auto service. Tires, locksmith, and oil change — delivered to your driveway.</p>
          </div>
          <div>
            <div className="footer-heading">Services</div>
            <ul className="footer-list">
              {["Mobile Tire Service","Auto Locksmith","Mobile Oil Change","Roadside Help"].map((s) => (
                <li key={s}><button onClick={() => go("services")}>{s}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="footer-heading">Company</div>
            <ul className="footer-list">
              {[["about","About"],["faqs","FAQs"],["blog","Blog"],["contact","Contact"]].map(([r,l]) => (
                <li key={r}><button onClick={() => go(r)}>{l}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="footer-heading">Contact</div>
            <ul className="footer-list">
              <li><a href="tel:+18255560026">📞 (825) 556-0026</a></li>
              <li><a href="mailto:info@serviauto.ca">✉ info@serviauto.ca</a></li>
              <li><span>📍 Calgary, Alberta</span></li>
              <li><span>🕐 Daily 7am – 8pm</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-btm">
          <div>© {new Date().getFullYear()} Servi Auto. All rights reserved. AMVIC Licensed Business. GST: 722126562RT0001</div>
          <div className="footer-legal"><a href="#">Privacy</a><a href="#">Terms</a></div>
        </div>
      </div>
    </footer>
  );
}

// ── STICKY MOBILE ──────────────────────────────────────────────
function StickyMobile({ go }: { go: (r: string) => void }) {
  return (
    <div className="sticky-mob">
      <a href="tel:+18255560026" className="stk-btn stk-call">📞 Call</a>
      <a href="sms:+18255560026" className="stk-btn stk-txt">💬 Text</a>
      <button onClick={() => go("quote")} className="stk-btn stk-qte">⚡ Quote</button>
    </div>
  );
}

// ── MAIN APP ───────────────────────────────────────────────────
export default function HomeClient() {
  const [route, setRoute] = useState("home");

  const go = useCallback((r: string) => {
    setRoute(r);
    setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50);
  }, []);

  const isBlogPost = route.startsWith("blog:");
  const blogSlug = isBlogPost ? route.replace("blog:", "") : "";

  return (
    <div className="sa-wrap">
      <style>{S}</style>
      <Header route={isBlogPost ? "blog" : route} go={go} />
      <main className="sa-page" style={{ paddingBottom: "68px" }}>
        {route === "home" && <HomePage go={go} />}
        {route === "services" && <ServicesPage go={go} />}
        {route === "about" && <AboutPage go={go} />}
        {route === "faqs" && <FaqsPage go={go} />}
        {route === "contact" && <ContactPage go={go} />}
        {route === "quote" && <QuotePage go={go} />}
        {route === "emergency" && <EmergencyPage go={go} />}
        {route === "blog" && <BlogPage go={go} />}
        {isBlogPost && <BlogPostPage slug={blogSlug} go={go} />}
        {(route === "areas") && <HomePage go={go} />}
      </main>
      <Footer go={go} />
      <StickyMobile go={go} />
    </div>
  );
}
