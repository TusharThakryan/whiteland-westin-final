# Whiteland Westin Residences — Lead-Generation Website

A Next.js 14 (App Router) + Tailwind CSS website for **Whiteland Westin Residences**,
Sector 103, Gurugram, built to maximize qualified leads for a branded ultra-luxury
residential project.

> This project was hand-built in a sandboxed environment with no internet access, so
> `npm install` / `npm run build` could not be executed here. Every file was written
> and syntax/import-checked with the TypeScript compiler in strict JS mode — but please
> run a local build before deploying (steps below).

## 1. Run it locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

Copy `.env.example` to `.env.local` and fill in real values before going live:

```bash
cp .env.example .env.local
```

| Variable | Purpose |
|---|---|
| `ANTHROPIC_API_KEY` | Optional. Powers the "Ava" AI concierge with live Claude responses. Without it, the concierge automatically uses a fast built-in knowledge-base fallback — the site works fully either way. |
| `LEADS_WEBHOOK_URL` | Optional. Forward every form submission (enquiry, site visit, quiz) to your CRM / Zapier / Google Sheet / Slack. Without it, leads are logged server-side in `app/api/enquiry/route.js`. |
| `NEXT_PUBLIC_SALES_PHONE` / `NEXT_PUBLIC_SALES_WHATSAPP` / `NEXT_PUBLIC_SALES_EMAIL` | Real sales contact details — also editable directly in `lib/projectData.js`. |

**Before launch:** replace the placeholder phone/WhatsApp numbers in
`lib/projectData.js` (`SALES_PHONE_TEL`, `SALES_WHATSAPP`) with your real sales line.

## 2. Deploy (live URL)

The fastest path to a live URL is Vercel (built by the Next.js team, free tier available):

```bash
npm i -g vercel
vercel
```

or push this folder to a GitHub repo and import it at vercel.com/new — Vercel
auto-detects Next.js, builds, and gives you a live `*.vercel.app` URL in ~60 seconds.
Add the environment variables from `.env.example` in the Vercel project settings.

Netlify, Cloudflare Pages, or any Node host also work.

## 3. Push to GitHub

```bash
git init
git add .
git commit -m "Whiteland Westin Residences website"
git branch -M main
git remote add origin <your-empty-github-repo-url>
git push -u origin main
```

---

## Tools & stack used

- **Next.js 14** (App Router) + **React 18** — pages, routing, image optimization, API routes
- **Tailwind CSS 3** — utility-first styling, fully custom design tokens (no default theme)
- **next/font** — self-hosted Google Fonts (Fraunces + Manrope), no layout shift
- **Claude (Anthropic API, `claude-sonnet-4-6`)** — optional live brain for the AI concierge, called server-side from `app/api/concierge/route.js`; a deterministic keyword-matched knowledge base (`lib/conciergeKnowledge.js`) is the offline fallback so the assistant never breaks
- Images are served directly from the original brochure's asset CDN via `next/image` (`next.config.js` allows `whitecollarrealty.com`) — swap in your own hosted photography whenever you have it

No paid APIs, databases, or accounts are required to run the site locally.

## Approach

The brief was trust + conversion for a ₹7–12 Cr branded residence, so the design leans
into hospitality cues (brass, deep ink-green, a hotel-concierge chat persona) rather
than a generic real-estate template, while every section is built to move a visitor
toward one of five conversion points: call, WhatsApp, AI chat, enquiry form, or a
booked site visit.

### Sections built
1. **Hero** — full-bleed tower photography, headline, trust chips (RERA / zero brokerage), instant CTAs
2. **Trust bar** — RERA numbers, zero-debt developer, Marriott operator, zero brokerage
3. **About** — developer + operator story, master-plan stats
4. **Project highlights** — 6-point grid pulled directly from the brochure
5. **Amenities** — filterable by category (Dine / Unwind / Move / Play / Family / Work) + photo gallery
6. **Residences** — 3 & 4 BHK cards with size/price, gated "request floor plan" CTA
7. **EMI & investment calculator** — live sliders (price, down payment, rate, tenure) computing EMI via standard amortization
8. **Location** — interactive radial "drive-time dial" (SVG, hover-driven) instead of a static map screenshot
9. **FAQ** — accordion, sourced from the brochure's Q&A
10. **Contact** — inline form + direct call/WhatsApp/email
11. **Sticky mobile action bar** — persistent Call / WhatsApp / Site Visit on mobile
12. **Footer** — compliance disclaimers, RERA numbers

### AI / interactive features for lead generation
- **AI-powered property concierge ("Ava")** — floating chat widget answering pricing,
  amenities, location and payment-plan questions instantly, escalating to a human
  callback when it doesn't know something. Wired to call Claude live if you add an API
  key; otherwise runs entirely offline on a grounded knowledge base — never invents facts.
- **Smart enquiry flow / lead qualification quiz** — a 3-question flow (configuration →
  purpose → timeline) that gives visitors a tailored recommendation *before* asking for
  contact details, then routes them straight to WhatsApp — this typically converts far
  better than a bare contact form.
- **EMI / investment calculator** — turns "₹7 Cr" from an abstract number into a
  concrete monthly figure, a proven trust- and lead-quality builder for HNI real estate.
- **Interactive location dial** — SVG compass with hover-driven drive times, more
  engaging (and mobile-friendly) than an embedded static map image.
- **WhatsApp deep-links** everywhere (hero, sticky bar, concierge, contact) prefilled
  with contextual messages so the sales team gets warm, specific leads.
- **Gated floor-plan requests** — turns a passive download into a captured lead.

## Notes & next steps
- Swap placeholder phone/WhatsApp/email in `lib/projectData.js` for the real sales desk.
- Point `LEADS_WEBHOOK_URL` at your CRM (or add a database) so leads aren't only in logs.
- Add `ANTHROPIC_API_KEY` to upgrade the concierge from rule-based to a live LLM.
- Replace hot-linked brochure images with your own licensed photography/renders when available.
- Run `npm run build` locally before deploying to catch any environment-specific issues.
