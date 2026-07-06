# FTA Events — Website Rebuild PRD

**Product:** fta-events.com (Frank Taylor & Associates event & ticketing site)
**Author:** Oliver Acton
**For:** Build in Cursor
**Version:** 1.0 · July 2026
**Status:** Ready to build

---

## 0. How to use this document in Cursor

This PRD is written to be dropped into your repo as `/docs/PRD.md` and referenced in Cursor. Build in the order set out in **§13 Build plan** — one phase at a time, small commits, with the acceptance criteria at the end of each section as your definition of done.

Two companion files ship alongside this PRD (in `/design-tokens/`):

- `colors_and_type.css` — all brand tokens (colour, type scale, radii, shadows, spacing, motion).
- `components.css` — button / badge / card / input primitives.
- `kit.css` — layout + section styles from the reference marketing site.

Import the tokens first; everything else references them. Your working conventions from previous builds apply throughout: very small incremental steps, changes limited to the files a step requires, inline UI messages (never browser alerts), clear acceptance criteria per step, RLS enforced, service-role key server-side only, never commit env files.

---

## 1. Overview

### 1.1 What this is

fta-events.com is the events arm of Frank Taylor & Associates. It promotes and sells tickets to two live event programmes for dental professionals:

1. **Buying a Dental Practice Masterclass** — a paid, full-day training course (£499 + VAT, or £249.50 + VAT for FTA Partner Members). Has its own five-page mini-site.
2. **The Ultimate Exit Strategy Seminar** — an evening seminar for practice owners considering a sale (£25 per ticket, proceeds donated to the *Wells on Wheels* charity, 2 hours CPD). Single long landing page.

The current site is built on **Wix** (Wix Website Builder + Wix Events for ticketing). It works but looks generic and off-brand. The FTA group now has a proper design system (single warm gold `#E4AD25` on near-black ink, Hanken Grotesk, generous rounded cards, calm motion, seller-first voice). This project rebuilds the whole site to that standard.

### 1.2 The goal in one line

Rebuild every page of fta-events.com on the FTA design system, keeping 100% of the content and the full booking/ticketing/checkout functionality, so the site looks like a premium extension of the FTA brand rather than a Wix template.

### 1.3 Success criteria

- Every current page is reproduced with equal or richer content — nothing is lost.
- Ticket selection, checkout, payment, VAT handling, member pricing, and confirmation all work end-to-end.
- Every screen passes a side-by-side design review against the FTA design system (tokens, type, spacing, components, motion).
- Lighthouse: Performance ≥ 90 mobile, Accessibility ≥ 95, SEO ≥ 95.
- Fully responsive from 360px to 1440px+.

### 1.4 Explicit non-goals (v1)

- No user accounts / login (guest checkout only, same as today).
- No CMS admin UI in v1 — events are managed directly in the database (see §14 for the optional admin panel as a fast-follow).
- No blog / articles section (the events site doesn't currently have one).
- No migration of the main FTA marketing site (ft-associates.com) — this is events only.

---

## 2. Guiding principles (non-negotiables)

1. **Design fidelity first.** If a choice is between "faster" and "on-brand", pick on-brand. The design system is the source of truth. Never invent new colours, never hand-draw replacement icons, never use emoji.
2. **Functional parity.** A visitor must be able to do everything they can do today: browse events, pick ticket types and quantities, see VAT and totals, check out, pay, and receive confirmation.
3. **Sentence case everywhere** for headings and body. Title Case is reserved for button labels only (e.g. "Book Now", "Buy Tickets", "Reserve Your Seat").
4. **Voice:** calm, expert, reassuring, seller-first. Speak to "you". No hype, no jargon.
5. **Incremental build.** Ship one page/component at a time behind the shared layout. Each step has acceptance criteria.
6. **Security discipline.** RLS on every table. Service-role key server-side only. Stripe secret key server-side only. No secrets in the client bundle. Never commit `.env`.

---

## 3. Tech stack & architecture

### 3.1 Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | **Next.js (App Router)**, React, TypeScript | SSR/SSG marketing pages + server actions for checkout. |
| Styling | **Tailwind CSS** mapped to the design tokens + the raw `components.css` primitives | See §4 for the token→Tailwind mapping. |
| UI primitives | **shadcn/ui** (restyled to brand) | Dialog, Select, Toast (for inline messages), Accordion. |
| Fonts | **Hanken Grotesk** (sans, all UI/headings) + **Lora** (serif, wordmark only) | Via `next/font` (Google Fonts). |
| Data | **Supabase** (Postgres + RLS) | Events, ticket types, orders, order items, attendees. |
| Payments | **Stripe Checkout** (hosted) + webhooks | Handles PCI; VAT via Stripe Tax or explicit line items. |
| Email | **Resend** (or Supabase + Postmark) | Order confirmation + ticket email. |
| Hosting | **Vercel** | Preview deploys per branch. |
| Analytics | **GA4** + optional **Meta Pixel** | Purchase + begin_checkout events. |

### 3.2 The ticketing decision (read before you start)

The current booking runs on **Wix Events**. You have two architectures. Pick one deliberately:

**Option A — Full rebuild (recommended).** Own the whole stack: events and tickets live in Supabase; checkout is **Stripe Checkout** (hosted, PCI-safe); confirmation emails via Resend. This gives total design control over the entire funnel including the ticket selector, and keeps you off Wix fees/lock-in. It matches your existing stack fluency (Supabase + Stripe + Next.js). **This PRD is written for Option A.**

**Option B — Keep Wix Events, restyle the marketing site.** Rebuild only the marketing/content pages in Next.js and deep-link "Buy Tickets" out to the existing Wix Events checkout (or embed it). Faster, but the checkout stays visually off-brand and you keep paying Wix. Documented as a fallback in **Appendix D** if you want a 2-week MVP.

> Recommendation: **Option A.** The whole point is to make the booking flow feel premium and on-brand; Option B leaves the most important conversion surface looking like Wix.

### 3.3 High-level architecture (Option A)

```
Next.js (Vercel)
├─ Marketing pages (SSG/ISR): home, masterclass mini-site, seminar landing
├─ Event pages (ISR + client ticket selector): /events/[slug]
├─ Server action: createCheckoutSession() → Stripe
├─ Route handler: /api/stripe/webhook → writes paid orders to Supabase
└─ Confirmation page: /orders/[orderId]/confirmed

Supabase (Postgres + RLS)
├─ events, ticket_types, orders, order_items, attendees
└─ read: public (published events only) · write: service role only

Stripe
├─ Checkout Session (line items = ticket_type × qty, +VAT)
└─ Webhook: checkout.session.completed → fulfil order

Resend → confirmation email with order summary
```

---

## 4. Design system integration

### 4.1 Import order

1. `colors_and_type.css` (tokens + semantic element defaults)
2. `components.css` (button/badge/card/input primitives)
3. Tailwind (mapped to the same tokens) for layout utilities

You can use the raw component classes (`.btn-primary`, `.practice-card`, `.article-card`, etc.) **and** Tailwind together. Keep component styling in the CSS primitives; use Tailwind for layout/spacing.

### 4.2 Core tokens (for `tailwind.config.ts`)

Map the CSS variables into Tailwind so utilities stay on-brand. Minimum set:

```ts
// tailwind.config.ts — theme.extend
colors: {
  gold:        { DEFAULT: '#E4AD25', hover: '#CE9A1B', deep: '#B4862A',
                 tint: '#FBF1D6', tint2: '#F6E7BE' },
  ink:         { DEFAULT: '#0F0F0A', pure: '#090909' },
  fg:          { 1: '#1A1A17', 2: '#5E5E5A', 3: '#8C8C88', 4: '#B6B6B2' },
  surface:     { DEFAULT: '#FFFFFF', 2: '#F4F4F3', 3: '#EFEFEE', disc: '#F3F3F1' },
  border:      { DEFAULT: '#E7E7E4', strong: '#1A1A17', gold: '#E4AD25' },
  badge: {
    nhsBg:'#E6F0FA', nhsFg:'#2F77BE',
    mixedBg:'#F7E8F6', mixedFg:'#A23B9E',
    privBg:'#E5F7EA', privFg:'#1F9D4D',
  },
  available: { DEFAULT:'#2DD443', fg:'#1AA836' },
},
fontFamily: {
  sans:  ['var(--font-hanken)', 'system-ui', 'sans-serif'],
  serif: ['var(--font-lora)', 'Georgia', 'serif'],
},
borderRadius: { xs:'8px', sm:'12px', md:'16px', lg:'20px', xl:'28px', pill:'999px' },
boxShadow: {
  xs:'0 1px 2px rgba(15,15,10,.05)', sm:'0 2px 8px rgba(15,15,10,.06)',
  md:'0 10px 28px rgba(15,15,10,.08)', lg:'0 24px 60px rgba(15,15,10,.12)',
  gold:'0 10px 24px rgba(228,173,37,.28)',
},
maxWidth: { container: '1200px' },
```

### 4.3 Type scale (desktop)

| Token | Size / line-height | Use |
|---|---|---|
| display | 64 / 1.05, 800 | hero H1 |
| h1 | 48 / 1.08, 800 | section titles / page titles |
| h2 | 34 / 1.12, 800 | sub-section titles, CTA banner |
| h3 | 22 / 1.25, 700 | card titles |
| h4 | 18 / 1.3, 700 | small headings |
| lead | 18 / 1.6 | intro paragraphs |
| body | 16 / 1.65 | body copy (colour `--fg-2`) |
| sm | 14 / 1.5 | secondary |
| xs | 12.5 / 1.4 | meta, eyebrows, refs |

Headings: weight 700–800, tracking `-0.02em`, `text-wrap: balance`, sentence case. Eyebrows: 12.5px, 700, uppercase, tracking `0.08em`, colour `--gold-deep`.

### 4.4 Layout rules

- Centred `1200px` container, `24px` gutter.
- Section padding `80px` top/bottom (`--sp-20`); large sections `96px`.
- Alternating light-grey band `--surface-2` to separate sections.
- 3-up and 4-up card grids collapsing to 2-up @980px and 1-up @600px.
- Sticky top nav (translucent white, `backdrop-filter: blur(8px)`, hairline bottom border).
- Near-black footer (`--ink-pure`) with brand plate, tagline, gold social discs.

### 4.5 Motion

Quiet: `opacity` + `translateY(8–12px)`, ease-out `cubic-bezier(.16,1,.3,1)`, 200–380ms. Card hover lifts ~3px with softened shadow. Gold buttons lift 1px + faint gold glow on hover. Carousels slide. No bounce, no parallax. Respect `prefers-reduced-motion` (use the `.reveal` pattern in `kit.css`).

### 4.6 Iconography & assets

- Use the supplied SVG icon set (social discs, arrows, status glyphs, feature discs) from the design-system `assets/icons/`. Two finishes: `*-yellow-white` (gold disc) and `*-white-yellow` (white disc).
- Where an exact SVG isn't provided (e.g. calendar / pin / video / clock for event cards), use **Lucide** at ~1.5–2px stroke in gold as the matched substitute.
- Logo: gold-plate serif wordmark (`assets/logo.png`). Favicon: `assets/favicon.ico`.
- Never use emoji (the current seminar page uses 📅 📍 ⏰ — replace these with Lucide `calendar`, `map-pin`, `clock` gold icons).

---

## 5. Information architecture / sitemap

```
/                                   Home — events landing (two programme cards)
│
├─ /buyersmasterclass               Masterclass — Home (overview)
│  ├─ /about                        About FTA
│  ├─ /the-masterclass              Full 8-topic curriculum + bonuses
│  ├─ /directors                    Andy Acton & Chris Strevens bios
│  ├─ /testimonials                 Testimonial wall / carousel
│  └─ /book-now                     Masterclass event list → event detail
│
├─ /sellers-seminar                 Ultimate Exit Strategy Seminar — landing
│  └─ /sellers-seminar/book-now     Seminar event list → event detail
│
├─ /events/[slug]                   Event detail + ticket selector (dynamic)
│     e.g. /events/birmingham-3, /events/london-5,
│          /events/communication-masterclass, /events/fta-padel-tournament-2026
│
├─ /checkout                        (Stripe redirect target / cancel return)
├─ /orders/[orderId]/confirmed      Order confirmation / thank you
│
└─ Global: sticky Nav, near-black Footer on every page
```

**Route notes**

- Keep current URL slugs where practical for SEO continuity (`/buyersmasterclass`, `/sellers-seminar`, `/event-details/[slug]`). If you modernise `/event-details/` → `/events/`, add 301 redirects from the old paths.
- The masterclass mini-site has its **own secondary nav** (Home · About · The Masterclass · Directors · Testimonials · Book Now). The seminar and home use the **primary nav** only.

---

## 6. Global components

### 6.1 Primary navigation (`<SiteNav>`)

- Sticky, translucent white, blur, hairline bottom border, height ~78px.
- Left: gold-plate serif logo (links home).
- Centre/right links: **Home · Masterclass · Seminar · Contact** (Contact can be a `mailto:`/phone or scroll-to-footer for v1).
- Right actions: WhatsApp gold disc icon + **"Book Now →"** ink-outline button (`.btn-outline-ink`).
- Mobile: hamburger → slide-down panel; links stack; keep the Book Now button prominent.

### 6.2 Masterclass sub-navigation (`<MasterclassNav>`)

- Appears only under `/buyersmasterclass/*`.
- Links: Home · About · The Masterclass · Directors · Testimonials · **Book Now** (gold primary).
- Active link: gold text. Sits directly under the primary nav (or replaces the centre links within the masterclass section — pick one and keep consistent; recommended: a secondary bar beneath the primary nav).

### 6.3 Footer (`<SiteFooter>`)

- Near-black band (`--ink-pure`).
- Left: gold logo plate + tagline **"Helping dental practice owners plan, value, and achieve their perfect exit since 1988."**
- Gold social discs: Facebook, Instagram, YouTube, LinkedIn (real URLs in §11.6).
- Optional link columns: Events, Programmes, Company, Legal (Privacy, Terms). Add a "back to top" gold square-arrow.

### 6.4 Buttons (from `components.css`)

| Class | Look | Use |
|---|---|---|
| `.btn-primary` | solid gold, ink text | primary CTAs ("Book Now", "Buy Tickets", "Checkout") |
| `.btn-dark` | near-black, white text | secondary emphasis |
| `.btn-outline` | white, gold hairline, ink text, trailing → | "Learn More →", "View details →" |
| `.btn-outline-ink` | white, ink hairline | nav "Book Now →" |
| `.btn-outline-on-gold` | ink outline on gold band | buttons inside the gold CTA banner |

Trailing arrow (→) nudges right 3px on hover.

### 6.5 Cards

- **Programme card** (home): white, soft shadow, rounded 20px, thumbnail, title, blurb, "Learn More →". Hover lift 3px.
- **Event card** (book-now lists): rounded, `--surface-3` fill or white with gold hairline; date chip (gold), title, venue, "Buy Tickets →" / "Details →". Use Lucide calendar + map-pin gold icons.
- **Feature/topic card** (the-masterclass, seminar "what you'll learn"): white, soft shadow, gold-disc icon, numbered kicker, title, bullet list.
- **Director/expert card**: portrait photo (rounded 20px), name (ink, bold), role (grey), bio paragraph.
- **Testimonial card**: white, rounded, soft shadow, large ink quote, grey attribution, gold stars.

### 6.6 Badges / pills

- Status: NHS (blue), Mixed (magenta), Private (green) — functional only. (Not heavily used on events but keep available.)
- "Summer Saver" / "Full Price" ticket-type labels: gold-tint pill.
- CPD badge: gold-tint pill, e.g. "2 hours CPD", "4 hours CPD".

---

## 7. Page specs

Each page: **purpose · sections (top→bottom) · content · components · acceptance criteria.** All copy below is the live content to preserve — reword only for clarity, never drop a fact.

### 7.1 Home (`/`)

**Purpose:** Route visitors into the two event programmes.

**Sections**
1. **Nav** (primary).
2. **Hero** — eyebrow "EVENTS"; H1 (display): *"Learn more about our exclusive events designed to help dental professionals buy, grow, and sell practices with confidence."* Optional scrimmed room/skyline photo behind, or a clean white hero with gold accent. Keep it airy.
3. **Two programme cards** (2-up grid, collapse to 1-up):
   - **Buyers Masterclass** — thumbnail(s); blurb: *"Are you ready to step into practice ownership? This isn't just a course about buying a practice. This course provides you with access to course directors who are the very best in the business with years of knowledge and experience in the dental sales market and the business of dentistry. By the end of the course, you will be totally prepared to buy your dental practice."* CTA **"Learn More →"** → `/buyersmasterclass`.
   - **Ultimate Exit Strategy Seminar** — thumbnail; blurb: *"Are you a practice owner considering your next steps? Join us for an exclusive evening designed specifically for practice owners looking to understand their best options and navigate the complexities of selling a dental practice when the time comes. Whether you're planning for retirement or seeking the best options for a future sale, our experts will guide you through every step of the process."* CTA **"Learn More →"** → `/sellers-seminar`.
4. **Footer.**

**Acceptance criteria**
- Two programme cards render with correct copy, thumbnails, hover lift, and correct destination links.
- Hero uses display type, sentence case, brand gold accent; no emoji.
- Fully responsive; passes design review.

### 7.2 Masterclass — Home (`/buyersmasterclass`)

**Purpose:** Sell the masterclass; drive to Book Now.

**Sections**
1. **Masterclass sub-nav.**
2. **Hero** — H1 *"Buying a Dental Practice Masterclass"*; sub *"Are you ready to step into practice ownership?"*; primary **"Book Now"** → `/buyersmasterclass/book-now`. Background: brand photo with dark scrim (rounded 28px frame).
3. **Intro block** — *"Are you serious about buying a dental practice? If you want to put yourself in the top 0.1% of buyers and buying a practice is your main priority, then read on!"* + the "This isn't just a course…" paragraph.
4. **"You'll leave with the skills to:"** bullet list:
   - Find and buy the practice of your dreams.
   - Stay one step ahead of the competition — you will know what the other 99.9% of potential buyers don't!
   - Step successfully into practice ownership so you get it right from the start.
   - Build a fulfilling and thriving career in dentistry.
   - And much more…
5. **Three numbered feature cards** (01/02/03):
   - **01 · One-Day Learning Programme** — *"By joining us on this one-day masterclass, you will learn everything you need to know… deciding what you want, understanding a Profit & Loss and EBITDA, how to assess a sales prospectus, working out your budget, undertaking the perfect viewing, arranging finance, becoming a leader, running a successful practice from day one, and much more."*
   - **02 · Expert Knowledge & Advice** — *"Our directors really are the very best in the business… they will share their knowledge, tips and advice throughout the programme."*
   - **03 · Ongoing Support** — *"You will have access to a wealth of information and tools to ensure a smooth and efficient start to your practice ownership journey."*
6. **"Step-by-step guidance"** split section (copy from live page) + two supporting photos.
7. **FAQ-style trio:** "How is the masterclass delivered?", "Who's the masterclass for?" (copy preserved) with **"Learn More →"** → `/the-masterclass`.
8. **Footer.**

**Acceptance criteria**
- All copy preserved; numbered cards use gold-disc/number kicker.
- Hero photo has scrim so white text is legible (contrast ≥ 4.5:1).
- CTAs route correctly.

### 7.3 Masterclass — About (`/buyersmasterclass/about`)

**Sections:** sub-nav → "ABOUT" eyebrow → **"Dental Market Experts"** block with the two paragraphs (sold over £2.5bn of dental practices; UK's leading dental sales broker 35+ years; mission statement) + supporting image → footer.

**Acceptance:** copy intact; single-column editorial layout, lead paragraph styling, comfortable measure (~65ch).

### 7.4 Masterclass — The Masterclass (`/buyersmasterclass/the-masterclass`)

**Purpose:** Full curriculum + bonuses + pricing + upcoming events.

**Sections**
1. Sub-nav.
2. Header — H1 *"Buying a Dental Practice Masterclass"*; sub *"Providing everything you need to be totally prepared to buy your dental practice!"* and *"Hosted by our expert Masterclass Directors, the one-day course will cover the following topics:"*
3. **Eight topic cards** (Topics 1–8), each: number kicker, title, description, "After attending the course, you will be able to:" bullet list. Full copy from live page for all eight (Deciding what you want; Understanding P&L, EBITDA & Reconstituted Net Profit; How to assess a sales prospectus; The perfect practice viewing; Working out your budget; How to arrange finance; Running a successful practice; Leadership). Lay out as a 2-up grid or an accordion; recommend 2-up cards for scannability.
4. **"Sign up today and you will also benefit from:"** — six numbered bonus items (01–06): perfect-viewing checklist; loan calculator; cash flow forecast template; guaranteed no finance fee via FTA Finance*; FTA Journal; 4 hours CPD. Include the footnote about FTA Finance and the *"saves on average £1,625"* line with its sub-note.
5. **Upcoming events** widget (event cards, live from DB) + pricing line: **"Tickets available at a cost of £499 + VAT per person (£249.50 + VAT for FTA Partner Members)."**
6. Footer.

**Acceptance:** all 8 topics + 6 bonuses render with full copy; CPD and pricing shown; event cards pull from DB; footnotes preserved.

### 7.5 Masterclass — Directors (`/buyersmasterclass/directors`)

**Sections:** sub-nav → H1 "Masterclass Directors" → intro *"Our masterclass directors have visited and assessed thousands of dental practices across the UK…"* → **two director cards**:
- **Andy Acton** — Director & Co-owner, Frank Taylor & Associates. Full bio (30+ years, FTA group, FTA Finance, FTA Financial & Wealth Management, FTA Media, founding director of FTA Law; sought-after public speaker).
- **Chris Strevens** — Director & Co-owner. Full bio (FTA Group, set up a dental unit for a bank, recognised expert in dental valuation and practice finance, writes/presents UK-wide).
→ Upcoming events widget → footer.

**Acceptance:** both bios intact with photos; consistent expert-card layout.

### 7.6 Masterclass — Testimonials (`/buyersmasterclass/testimonials`)

**Purpose:** Social proof.

**Sections:** sub-nav → H1 *"Our testimonials speak for themselves…"* → **testimonial grid/carousel** with the quotes captured from the live page (e.g. "Great day spent with FTA in Birmingham…", "Andy and Chris make a fantastic duo…", "Excellent and informative day…", "Very insightful as an associate…", "Speakers were very engaging and informative…", "This is a wonderful course…", "Andy and Chris were fantastic at explaining everything…", "Fantastic and insightful course…", and the Safa Somi 1-to-1 consultation quote). Include gold stars. → footer.

**Acceptance:** all quotes preserved; testimonial cards on brand; carousel (if used) has working gold circle arrows + disabled end states + reduced-motion support.

### 7.7 Masterclass — Book Now (`/buyersmasterclass/book-now`)

**Purpose:** List upcoming masterclass events → event detail.

**Sections:** sub-nav → H1 "Upcoming events" → **event card list** (from DB, filtered to `programme = 'masterclass'`, future dates). Each card: date chip, title (e.g. "Birmingham"), venue ("Castle Bromwich Hall Hotel"), **"Buy Tickets →"** → `/events/[slug]`. Empty state: "No masterclass dates are open right now — check back soon or contact us." → footer.

**Acceptance:** cards render from DB; sold-out/past events handled; links resolve to correct event detail.

### 7.8 Sellers Seminar — Landing (`/sellers-seminar`)

**Purpose:** Sell the £25 evening seminar; drive to Book Now.

**Sections**
1. Primary nav.
2. **Hero** — H1 *"The Ultimate Exit Strategy Seminar"*; tagline *"Plan your perfect exit – with confidence, clarity, and control."*; event meta row using **Lucide gold icons** (replace the current emoji): 📅→calendar *"Thursday 10th September 2026"*, 📍→map-pin *"Birmingham"*, ⏰→clock *"6.30pm – 9.30pm"*; primary **"Reserve Your Seat Now"** → `/sellers-seminar/book-now`.
3. **"Considering your next steps as a practice owner?"** intro (three paragraphs preserved).
4. **"What You'll Learn"** — three feature cards with images:
   - **Planning for a Sale** (4 bullets: market landscape; 2026 valuation drivers; positioning for the right buyers; value-enhancement strategies).
   - **The Legal Process** (4 bullets: prepare early; property in deal structure; NHS contract transfer; due diligence & completion).
   - **Supporting Your Move into Retirement** (4 bullets: personal finance planning; timing; tailored financial solutions; protect & grow wealth post-sale).
5. **"Meet the Experts"** — four expert cards: Andy Acton (Director, FTA); Chris Strevens (Director, FTA); Adam Brookbanks (Managing Director, FTA Financial & Wealth Management); Ray Goodman (Partner, Acuity Law). Photos + names + roles. CTA **"Book Now"**.
6. **"Why Attend"** — pull-quote *"Knowledge is power — especially when planning your future."* + 4 bullets (insider insights; timeline & key decisions; avoid costly mistakes; leave with a clear action plan).
7. **"Ready to start planning your perfect exit?"** closing block — seats limited; reserve today; **"Earn 2 hours of CPD"** (CPD gold pill); pricing: **"Pay just £25.00 per ticket — all proceeds donated directly to the Wells on Wheels charity"** (link the charity to ft-associates.com/making-a-difference/); primary **"Book Now"**.
8. Footer.

**Acceptance:** all copy + all four experts preserved; **no emoji** (Lucide gold icons instead); charity link works; CPD + price + donation clearly shown; CTAs route to book-now.

### 7.9 Sellers Seminar — Book Now (`/sellers-seminar/book-now`)

**Purpose:** List seminar dates.

**Sections:** header "Save Your Spot" → **event card list** (from DB, `programme = 'seminar'`), each with date, city + venue (e.g. "Thu 10 Sept — Birmingham / Castle Bromwich Hall Hotel"; "Thu 26 Mar — London / Kaya Great Northern Hotel, Kings Cross"), time range, share links, **"Buy Tickets →"** → `/events/[slug]`. "Back" link → `/sellers-seminar`. → footer.

**Acceptance:** cards render from DB; past dates show "Details" not "Buy Tickets"; share links (FB/X/LinkedIn) generate correctly.

### 7.10 Event detail + ticket selector (`/events/[slug]`)

**This is the core conversion page. Must be pixel-clean and on-brand.**

**Sections**
1. Nav (primary).
2. **Event header** — title (e.g. "Birmingham"), date chip, venue; optional hero image.
3. **Time & Location** — full datetime (e.g. *"11 Sept 2026, 09:00 – 17:00"*) with calendar icon; full address (e.g. *"Castle Bromwich Hall Hotel, Chester Rd, Birmingham B36 9DE, UK"*) with map-pin icon; optional embedded map / "Get directions" link.
4. **Tickets** — **ticket selector** (the critical interactive component):
   - One row per ticket type. Each row: name (e.g. "Summer Saver", "Full Ticket Price"), sale-end note (e.g. "Sale ends 31 Jul, 23:50"), price + VAT line (e.g. **"£159.20 +£31.84 VAT"**), and a **quantity stepper** (– / value / +), min 0, max = remaining inventory.
   - **Member pricing:** where applicable (masterclass), support a member ticket type / promo (£249.50 + VAT) — see §9.4.
   - Live **running total** updates as quantities change (subtotal, VAT, total).
   - **"Checkout"** primary button, disabled until total > £0; inline message if a ticket type is sold out or sale window closed.
5. **Share this event** — Facebook / X / LinkedIn share links (preserve current behaviour and URLs).
6. Footer.

**Behaviour**
- Quantity changes recompute subtotal + VAT + total instantly (no full reload).
- Respect `sale_starts_at` / `sale_ends_at` windows: outside the window the row is disabled with a note ("Sale ends…" / "Sales open soon").
- Respect inventory: cap the stepper at remaining tickets; show "Only N left" when low; "Sold out" when zero.
- "Checkout" calls the server action `createCheckoutSession()` (§9.2) and redirects to Stripe.

**Acceptance**
- Ticket rows render from DB with correct name, price, VAT, sale window, inventory.
- Stepper honours min/max; total is correct to the penny including VAT.
- Checkout disabled at £0; enabled and functional above £0.
- Share links produce correct pre-filled URLs.
- Fully responsive; sticky order summary on mobile is a plus.

### 7.11 Checkout (Stripe) + confirmation (`/orders/[orderId]/confirmed`)

**Flow (see §9):**
1. On "Checkout", create a Stripe Checkout Session with line items (ticket_type × qty) + VAT, and a pending `order` in Supabase.
2. Redirect to Stripe hosted checkout (collects attendee name, email, card — PCI handled by Stripe).
3. Stripe webhook `checkout.session.completed` → mark order paid, decrement inventory, create attendee records, send confirmation email.
4. Redirect back to **confirmation page**: order reference, event name, date, venue, tickets purchased, total paid, "add to calendar" (.ics), and a note that a confirmation email is on its way.
5. Cancel/return path → back to the event page with an inline "Checkout cancelled — your tickets are still available" message.

**Acceptance**
- End-to-end purchase works in Stripe test mode.
- Inventory decrements exactly once (idempotent webhook).
- Confirmation page shows correct order details; email is received.
- No secrets in the client; webhook signature verified.

---

## 8. Data model (Supabase)

```sql
-- events
id              uuid pk default gen_random_uuid()
slug            text unique not null           -- e.g. 'birmingham-3'
programme       text not null                  -- 'masterclass' | 'seminar' | 'other'
title           text not null                  -- 'Birmingham'
city            text
venue_name      text
venue_address   text
starts_at       timestamptz not null
ends_at         timestamptz
description     text
hero_image_url  text
cpd_hours       numeric
status          text not null default 'published'  -- 'draft' | 'published' | 'past'
created_at      timestamptz default now()

-- ticket_types
id              uuid pk
event_id        uuid fk → events(id) on delete cascade
name            text not null                  -- 'Summer Saver' | 'Full Ticket Price' | 'Member'
price_pence     integer not null               -- ex-VAT, e.g. 15920
vat_rate        numeric not null default 0.20
sale_starts_at  timestamptz
sale_ends_at    timestamptz
inventory       integer                        -- null = unlimited
sold            integer not null default 0
member_only     boolean not null default false
sort_order      integer default 0

-- orders
id              uuid pk
event_id        uuid fk → events(id)
status          text not null default 'pending' -- 'pending' | 'paid' | 'cancelled' | 'refunded'
subtotal_pence  integer not null
vat_pence       integer not null
total_pence     integer not null
currency        text not null default 'gbp'
stripe_session_id text unique
buyer_name      text
buyer_email     text
created_at      timestamptz default now()
paid_at         timestamptz

-- order_items
id              uuid pk
order_id        uuid fk → orders(id) on delete cascade
ticket_type_id  uuid fk → ticket_types(id)
quantity        integer not null
unit_price_pence integer not null               -- ex-VAT snapshot
vat_pence       integer not null

-- attendees (optional per-ticket details)
id              uuid pk
order_id        uuid fk → orders(id) on delete cascade
ticket_type_id  uuid fk → ticket_types(id)
full_name       text
email           text
```

**RLS**
- `events`, `ticket_types`: `select` allowed to `anon`/`authenticated` **only where** `status = 'published'` (and event not draft). No client writes.
- `orders`, `order_items`, `attendees`: **no anon read/write.** All writes via the service-role key from server actions / the webhook only. (Buyers see their confirmation via a signed order id in the URL / a server-rendered page, not a client query.)

**Seed data:** create the current live events so the site isn't empty — masterclass: Birmingham (11 Sept), Birmingham (10 Sept), London, Communication Masterclass, FTA Padel Tournament; seminar: Birmingham (10 Sept 18:30–21:30), London (26 Mar 18:30–21:30). Ticket types per §7.10 / §11.

---

## 9. Booking & checkout logic

### 9.1 Pricing & VAT

- Prices are stored **ex-VAT in pence**; VAT (default 20%) computed at display and checkout. Show both lines ("£159.20 +£31.84 VAT") exactly as today.
- Totals: `subtotal = Σ(unit_price × qty)`, `vat = Σ(unit_price × qty × vat_rate)`, `total = subtotal + vat`. Round per line item to avoid penny drift; reconcile against Stripe's computed total.
- Seminar tickets are £25.00 (confirm whether VAT applies / is inclusive — the seminar page shows a flat "£25.00 per ticket"; model as VAT-inclusive or zero-rated per finance's guidance).

### 9.2 Server action `createCheckoutSession()`

Server-side only. Steps: validate event is published and on sale; validate requested quantities ≤ remaining inventory; build Stripe line items from `ticket_types` (never trust client prices — re-read from DB); create a `pending` order + order_items; create Stripe Checkout Session (`mode: 'payment'`, success_url → `/orders/[id]/confirmed`, cancel_url → event page); store `stripe_session_id`; return the Checkout URL. Inline error messages on validation failure (sold out, sale closed) — no alerts.

### 9.3 Webhook `/api/stripe/webhook`

Verify signature. On `checkout.session.completed`: idempotently mark order `paid`, set `paid_at`, increment `ticket_types.sold`, capture `buyer_name`/`buyer_email` from the session, create attendee rows, trigger confirmation email. Guard against double-processing (check order status before mutating). Handle `checkout.session.expired` → release the pending hold.

### 9.4 Member pricing (masterclass)

Two clean options — pick one:
- **(a) Member ticket type** flagged `member_only = true`, unlocked by a code entered on the event page (validated server-side) — simplest, on-brand, no accounts.
- **(b) Stripe promotion code** (£249.50 tier) applied at checkout.
Recommended: **(a)** with a small "FTA Partner Member? Enter your code" disclosure on the event page; server validates the code before exposing the member price.

### 9.5 Emails

Confirmation email (Resend): FTA-branded (gold plate header, ink text), order reference, event title/date/venue, tickets + total, .ics attachment, contact line. Send only after `paid`.

---

## 10. Cross-cutting requirements

**Responsive:** 360→1440px+. Grids collapse per §4.4. Ticket selector stacks cleanly; consider a sticky total bar on mobile.

**Accessibility (WCAG 2.1 AA):** semantic landmarks; visible focus rings (gold tint); alt text on all images; scrim contrast ≥ 4.5:1 for hero text; ticket steppers keyboard-operable with ARIA live region announcing the updated total; carousels reduced-motion aware; forms labelled.

**SEO/meta:** per-page `<title>`/description/OG/Twitter tags (the current site is `noindex` — **decide with marketing whether to make it indexable**; recommend indexable with proper canonicals for the events site). Structured data: `Event` schema (JSON-LD) on `/events/[slug]` with name, startDate, location, offers (price, priceCurrency, availability) — improves Google event listings. Sitemap + robots.

**Performance:** `next/image` for all imagery (the current Wix images are heavy); font `display: swap`; ISR for event pages; lazy-load below-the-fold carousels.

**Analytics:** GA4 pageviews + `begin_checkout` (on Checkout click) + `purchase` (confirmation page). Optional Meta Pixel for retargeting seminar/masterclass audiences.

**Legal:** Privacy Policy + Terms + cookie consent (privacy-preserving default). Refund/cancellation policy for tickets.

---

## 11. Content inventory (preserve verbatim facts)

> Full source copy is captured in the page specs (§7). Key facts to never lose:

- **11.1 Company line / footer tagline:** "Helping dental practice owners plan, value, and achieve their perfect exit since 1988." "Since 1988" appears in footer; the About page also cites "35+ years" and "sold over £2.5 billion of dental practices" — keep both as written on their respective pages.
- **11.2 Masterclass price:** £499 + VAT per person (£249.50 + VAT for FTA Partner Members).
- **11.3 Masterclass ticket types (live example — Birmingham 11 Sept):** Summer Saver £159.20 +£31.84 VAT (sale ends 31 Jul, 23:50); Full Ticket Price £199.00 +£39.80 VAT (sale ends 09 Sept, 17:00). *(These differ from the "£499+VAT" headline; confirm which events use which pricing — the £499 is the standard masterclass, the £159–199 tiers appear on a specific Birmingham event. Model per-event ticket types, don't hardcode.)*
- **11.4 Seminar price:** £25.00 per ticket, all proceeds to *Wells on Wheels* charity; earns 2 hours CPD.
- **11.5 CPD:** Masterclass = 4 hours CPD; Seminar = 2 hours CPD.
- **11.6 Social URLs (footer, all pages):**
  - Facebook: https://www.facebook.com/FrankTaylorandAssociates
  - Instagram: https://www.instagram.com/franktaylorassoc/
  - YouTube: https://www.youtube.com/@franktaylorassociates
  - LinkedIn: https://www.linkedin.com/company/871090/
- **11.7 Charity link:** https://www.ft-associates.com/making-a-difference/
- **11.8 Experts (seminar):** Andy Acton (Director, FTA); Chris Strevens (Director, FTA); Adam Brookbanks (Managing Director, FTA Financial & Wealth Management); Ray Goodman (Partner, Acuity Law).
- **11.9 Venues:** Castle Bromwich Hall Hotel, Chester Rd, Birmingham B36 9DE; Kaya Great Northern Hotel, Kings Cross, Pancras Rd, London N1C 4TB; Leonardo Royal London St Paul's.

---

## 12. Assets

- Logo (gold serif wordmark): design-system `assets/logo.png`. Favicon: `assets/favicon.ico`.
- Icon set + social discs + arrows + status glyphs: `assets/icons/*` (two finishes each).
- Photography: current Wix images can be re-exported and optimised, or replace with FTA brand photography (warm, natural, professional dental settings + clinicians). Director/expert portraits are on the live site (Andy Acton, Chris Strevens, Adam Brookbanks, Ray Goodman) — re-export at higher quality.
- Event imagery: venue/city photos where available.
- **Fonts:** Hanken Grotesk + Lora via `next/font`. (Design-system note: these are close stand-ins for the real brand typeface — confirm the true font with the FTA team; if licensed files exist, swap them in via `next/font/local`.)

---

## 13. Build plan (phased, incremental)

Ship in this order. Each phase is a small set of commits with its own acceptance criteria (above). Roughly one focused block per phase given ~6–8 hrs/week.

**Phase 0 — Foundations**
Scaffold Next.js + TS + Tailwind; wire `next/font` (Hanken + Lora); import `colors_and_type.css` + `components.css`; map tokens into `tailwind.config.ts`; add shadcn/ui; set up Supabase project + env (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `RESEND_API_KEY`). Build `<SiteNav>`, `<MasterclassNav>`, `<SiteFooter>`, and the button/card/badge primitives as reusable components. *Done when:* a blank page renders nav + footer perfectly on brand, responsive.

**Phase 1 — Static marketing pages**
Home → Masterclass Home → About → The Masterclass → Directors → Testimonials → Seminar landing. Hardcode content first (from §7), extract shared section components. *Done when:* every marketing page passes design review with full copy, no emoji, correct routing.

**Phase 2 — Data + event pages**
Supabase schema + RLS + seed the live events/ticket types. Build `/buyersmasterclass/book-now` and `/sellers-seminar/book-now` event lists from DB. Build `/events/[slug]` detail with the ticket selector (steppers + live totals + VAT + sale windows + inventory). *Done when:* event lists and detail pages render from DB with correct pricing/VAT and a working (not-yet-paying) selector.

**Phase 3 — Checkout**
`createCheckoutSession()` server action → Stripe Checkout (test mode) → webhook → order fulfilment → confirmation page + email + .ics. Member-code pricing. Cancel path. *Done when:* full purchase works end-to-end in test mode, inventory decrements once, email received.

**Phase 4 — Polish & launch**
SEO/meta + Event JSON-LD; GA4/Pixel; accessibility pass; Lighthouse ≥ targets; 301 redirects from old `/event-details/` and Wix paths; privacy/terms/cookie; switch Stripe to live; DNS cutover. *Done when:* success criteria in §1.3 are met.

---

## 14. Fast-follows (post-v1, optional)

- **Admin panel** to create/edit events + ticket types (Supabase-auth-gated) so you're not editing rows by hand.
- **Discount codes** table (beyond member pricing).
- **Waitlist** when sold out.
- **Attendee CSV export** per event for the ops team.
- **Calendar feed** of upcoming events.

---

## Appendix A — Env vars

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=        # server only
STRIPE_SECRET_KEY=                # server only
STRIPE_WEBHOOK_SECRET=            # server only
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
RESEND_API_KEY=                   # server only
NEXT_PUBLIC_SITE_URL=
```
Never commit `.env*`. Frontend reads only the `NEXT_PUBLIC_*` values.

## Appendix B — Design token quick reference

Gold `#E4AD25` (hover `#CE9A1B`, deep `#B4862A`, tint `#FBF1D6`). Ink `#0F0F0A`, pure `#090909`. Body grey `#5E5E5A`. Surfaces `#FFFFFF` / `#F4F4F3` / `#EFEFEE`. Border hairline `#E7E7E4`. Radii 16 (buttons) / 20 (cards) / 28 (hero). Shadows soft/neutral. Type: Hanken Grotesk (sans), Lora (serif wordmark). Full set in `/design-tokens/colors_and_type.css`.

## Appendix C — Component → class map (from `components.css`)

Buttons: `.btn` + `.btn-primary|btn-dark|btn-outline|btn-outline-ink|btn-ghost` (+ `.btn-sm|btn-lg`). Cards: `.practice-card`, `.article-card`, `.feature-card`, `.quote-card`. Badges: `.badge-nhs|mixed|private|tip`, `.avail`. Inputs: `.field`, `.search-panel`. Carousel arrow: `.car-arw`. Layout: `.container`, `.section`, `.band`, `.grid-3`, `.grid-4`. (See `/design-tokens/components.css` + `kit.css`.)

## Appendix D — Fallback (Option B: keep Wix Events)

If you want a 2-week MVP: rebuild only the marketing pages (§7.1–7.9) in Next.js on the design system, and for booking, deep-link "Buy Tickets" to the existing Wix Events event-detail URLs (or embed the Wix Events widget in an iframe styled to sit inside the brand frame). Trade-off: the checkout surface stays Wix-branded and you keep the Wix subscription. Migrate to Option A (§3.2) when ready.

## Appendix E — Old → new URL map (add 301s)

| Old (live) | New |
|---|---|
| `/buyersmasterclass/masterclass-directors` | `/buyersmasterclass/directors` |
| `/event-details/[slug]` | `/events/[slug]` |
| `/book-now-1` | `/sellers-seminar/book-now` |
| `/buyersmasterclass/book-now` | (keep) |

(Keep other paths identical to preserve SEO. Confirm final slugs before cutover.)
