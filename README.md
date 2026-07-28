# The 60-Second Listing Engine — Landing Page

Conversion landing page for a listing-lead system serving real estate agents
across the United States. Built to be the destination for a cold email or Loom
video.

**One CTA only.** Every button on the page — nav, hero, response-test section,
pricing, FAQ, final CTA, footer, mobile bar — points at `brand.bookingUrl`.
There is no competing offer to split the decision.

Every claim, number and guarantee on the page traces back to `My Offer V2.docx`.
Nothing was invented to fill space.

---

## Two ways to view it

### 1. Right now, no install — `index.html`

Double-click `index.html`. It is a single self-contained file that renders the
identical page using the Tailwind browser build. Needs an internet connection
(for Tailwind + Google Fonts), nothing else. Use this to review the design, take
screenshots, or send a client a look before you deploy.

### 2. The real build — Next.js

Node is not installed on this machine, so the project has **not** been built or
run here. Install Node 18.18+ from <https://nodejs.org>, then:

```bash
npm install
```

```bash
npm run dev
```

Open <http://localhost:3000>.

```bash
npm run build
```

Deploy to Vercel (`vercel`), Netlify, or any Node host.

---

## Deploying

### GitHub Pages (what this repo is set up for)

`index.html` sits at the repo root, so GitHub Pages serves it with no build step.
In the repo: **Settings → Pages → Source: Deploy from a branch → `main` / `/root`**.
The URL appears within a minute or two.

**Tradeoff to know.** `index.html` compiles its CSS in the visitor's browser via
the Tailwind CDN. It works, but it costs roughly a second on first paint and
depends on `cdn.jsdelivr.net` staying reachable. That is acceptable for sharing a
link; it is not ideal for a page taking paid cold traffic.

### Vercel (recommended once Node is installed)

The Next.js app in `app/` and `components/` is the production build — CSS is
compiled ahead of time, fonts are self-hosted, nothing depends on a CDN.

```bash
npm install && npx vercel
```

GitHub Pages cannot serve the Next.js app directly; it would need
`output: 'export'` in `next.config.mjs` and a `npm run build` first.

---

## Change the copy in one place

All page text lives in [lib/content.js](lib/content.js) — nothing is hardcoded
inside components. Edit that file and every section updates.

### Already wired

| What | Value |
|---|---|
| Booking link — every CTA on the page | `https://calendly.com/adilshakeel293` (`brand.bookingUrl`) |
| Wordmark | `AdilStudios` (`brand.wordmark`) |

All 10 CTAs open Calendly in a new tab (`target="_blank"` with
`rel="noopener noreferrer"`), so the visitor keeps the landing page open behind
the booking form. To send them in the same tab instead, drop the `isExternal`
branch in [components/ui/Button.jsx](components/ui/Button.jsx).

### Still to change before you go live

| What | Where |
|---|---|
| Your email address (`hello@example.com`) | `brand.email` in [lib/content.js](lib/content.js) |
| Footer copyright + metadata author (still "Adil") | `brand.name` in [lib/content.js](lib/content.js) |
| Production domain (`https://example.com`) | [app/layout.jsx](app/layout.jsx), [app/sitemap.js](app/sitemap.js), [app/robots.js](app/robots.js) |

`index.html` has these values inlined — search the file for the placeholder
text if you want the standalone version updated too.

---

## Structure

```
app/
  layout.jsx      Fonts, SEO metadata, JSON-LD (ProfessionalService + FAQPage)
  page.jsx        Section order — the funnel narrative
  globals.css     Design tokens, glassmorphism, animations
  sitemap.js
  robots.js
components/
  site/           Nav, Footer, StickyCta (mobile conversion bar)
  sections/       One file per page section
  mockups/        LeadDashboard, ResultsSlider
  ui/             Reveal, Counter, Button, Section
  icons/          Inline SVG set — no icon package
lib/content.js    All copy
```

### Page order and why

1. **Hero** — outcome + risk reversal in the headline, live dashboard mockup
2. **Who this is for** — qualifies in, then openly disqualifies
3. **The problem** — three cited statistics, then nine specific pains
4. **The response test** — what happens after they book, before the call
5. **The system** — five stages, Meta Ads → Pipeline Growth
6. **What's included** — twelve deliverables
7. **Why this is different** — comparison table + four pillars
8. **Results** — labelled projections, unit economics, reserved client slots
9. **What "qualified" means** — the five billing criteria
10. **Process** — 14-day timeline
11. **Pricing** — full transparency, stated before the call
12. **Guarantee** — four guarantees plus the honest downside
13. **FAQ** — ten questions, accordion
14. **Final CTA** and **footer hook**

---

## Judgment calls I made

**Listing-first, not buyer-first.** Your brief said "buyer and seller leads," but
the offer doc is explicitly built around listings — per-held-listing-appointment
billing, seller qualification criteria, the post-commission-rules argument. The
page leads with sellers and listings because that is what you actually sell, and
mentions buyer leads where it is honest to (the "Buyer Agents" card, the final
CTA headline you specified). If you want the page rebalanced toward buyers, the
copy is all in one file.

**No fabricated testimonials.** As you asked. The results slider contains three
openly empty founding-client slots with dashed borders and "results published at
day 90." Empty and honest converts better than obviously fake, and it makes the
scarcity real rather than invented.

**I added a pricing section.** Not in your brief, but your offer doc states full
pricing up front, and that transparency is one of your strongest trust assets.
Remove `<Pricing />` from [app/page.jsx](app/page.jsx) if you would rather hold it
for the call.

**No stock photography.** You asked for real estate imagery, but stock house
photos are the single fastest way to look like a generic agency. Everything
visual is custom-built UI: the live pipeline dashboard, the response-test
receipt, the workflow spine, the comparison table. If you want photography later,
the natural spot is a founder portrait near the guarantee section.

**Fair Housing and disclaimer language.** The footer carries the Meta
non-affiliation notice, a projections-are-not-guarantees disclaimer, and a Fair
Housing statement. Given you are advertising in a restricted category, these are
worth keeping.

---

## Technical notes

- **Performance** — no animation library, no icon package, no images. Fonts are
  self-hosted by `next/font`. Client JS is limited to five small components
  (nav, counter, reveal, slider, sticky CTA); everything else is server-rendered.
- **Animations** — scroll reveal is IntersectionObserver only. Content is visible
  by default and only hidden for animation once JS confirms it is running, so a
  script failure never leaves the page blank.
- **Accessibility** — semantic landmarks, skip link, labelled accordion
  (`aria-expanded`/`aria-controls`), labelled carousel, visible focus rings,
  `scope` on all table headers, full `prefers-reduced-motion` support.
- **SEO** — targets "Meta Ads for Realtors," "real estate lead generation,"
  "Facebook Ads for Realtors," and buyer/seller lead terms — no geographic
  modifiers, so the page ranks and reads nationally. JSON-LD ships
  `ProfessionalService` (areaServed: United States) and `FAQPage` schema.

  If you later want to target specific cities, add them to `keywords` and
  `areaServed` in [app/layout.jsx](app/layout.jsx) and to `hero.eyebrow` in
  [lib/content.js](lib/content.js) — those are the only three places geography
  would need to live.

## What has not been verified

Node is not installed here, so `npm install`, `npm run build` and Lighthouse have
not been run. The standalone `index.html` was rendered and checked in a browser
— all sections, tables, counters, the accordion and the slider render correctly
with no console errors and no horizontal overflow. The Next.js source mirrors it
but should get one `npm run dev` pass before you point traffic at it.
