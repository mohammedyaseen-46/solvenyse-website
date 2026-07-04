# Solvenyse Technologies — Corporate Website

Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion + shadcn/ui.

All 7 pages are built: Home, About, Services, Portfolio, Careers, Insights (Blog + post template), and Contact — plus shared Navbar, Footer, floating WhatsApp/Call + chat widget, sitemap.xml, and robots.txt.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Build for production:

```bash
npm run build
npm start
```

Deploys to Vercel with zero config — just connect the repo.

## What's already real (not placeholder)

- **Logo** — your uploaded logo mark, in `public/images/logo-mark.png`, used in the navbar and footer via `components/layout/Logo.tsx`
- **Brand banner** — your uploaded banner, in `public/images/banner.jpg`, featured on the About page and cropped into `public/images/og-cover.jpg` for social share previews
- **Founder** — S. Mohammed Yaaseen, listed as Founder & CEO on the About page team grid (`lib/content.ts` → `teamMembers`)
- **Phone / WhatsApp** — +91 94440 82253, wired into the header, footer, contact page, and the floating WhatsApp/Call button
- **Email** — solvenysetechnologies@gmail.com, used for the contact form's mailto fallback, careers "Apply Now" links, and footer
- **Instagram** — @solvenyse_technologies, linked in the footer and contact page

## What's still placeholder (search for `PLACEHOLDER` in the code)

| What | File | Notes |
|---|---|---|
| Office address | `lib/site-config.ts` → `contact.address` | Currently defaults to "Madurai, Tamil Nadu, India" (city only) — no street address was provided |
| Google Map | `lib/site-config.ts` → `contact.mapEmbedSrc` | Currently a generic city-level embed; swap for your real address |
| LinkedIn / Twitter / Facebook | `lib/site-config.ts` → `social` | Only Instagram was provided — these still point to placeholder URLs |
| Live chat widget | `components/layout/FloatingActions.tsx` | Comment at top of file shows where to drop a provider script (Tawk.to, Crisp, etc.) in `app/layout.tsx` |
| Contact form submission | `components/sections/ContactForm.tsx` | Currently simulates a submit — wire up a real API route or form backend (see comment in file) |
| Team photos | `components/sections/TeamGrid.tsx` | Currently initials avatars — swap for real photos |
| Blog posts, testimonials, case studies, job openings | `lib/content.ts` | Realistic placeholder copy — replace at your own pace |
| Portfolio/blog visuals | `components/sections/PortfolioGrid.tsx`, `PortfolioPreview.tsx`, `BlogGrid.tsx` | On-brand gradient tiles standing in for real screenshots/photos |

## Theming

All brand colors, fonts, radii, and shadows are centralized as design tokens in `tailwind.config.ts` (see the comment block at the top of that file) and `app/globals.css`. Change a token once and it updates everywhere.

## Project structure

```
app/                  Routes (App Router) — one folder per page
components/ui/        Base primitives (button, input, select, dialog, accordion, badge…)
components/sections/  Page-section building blocks (hero, services grid, testimonials…)
components/layout/    Navbar, Footer, Logo, floating action buttons
lib/                  site-config.ts (contact/nav/social), content.ts (all page copy), utils.ts
public/images/        Logo, banner, and OG cover image
```

## Status

- [x] Project scaffold, Tailwind theme tokens, fonts
- [x] Navbar, Footer, floating WhatsApp/Call + chat widget
- [x] Home page
- [x] About page (story, values, team, timeline)
- [x] Services page (all 4 services with "what's included")
- [x] Portfolio page (filterable grid + detail modal)
- [x] Careers page (culture + open roles + apply)
- [x] Insights / Blog (listing + post template)
- [x] Contact page (validated form + info + map + socials)
- [x] sitemap.xml / robots.txt

## Before you launch

1. Confirm your real office address and swap the map embed.
2. Add LinkedIn/Twitter/Facebook URLs once those accounts exist (or remove the icons you won't use).
3. Wire the contact form to a real backend.
4. Connect a live chat provider, or remove the placeholder widget.
5. Swap placeholder team photos, blog posts, and case studies for real ones as they're ready.
