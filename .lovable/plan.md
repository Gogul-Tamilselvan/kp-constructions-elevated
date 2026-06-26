
# KP Constructions — Premium Corporate Website

A handcrafted, editorial, engineering-grade single-page (with route-split sub-pages) marketing site built on the project's TanStack Start + React 19 + Tailwind v4 stack (the brief mentions Next.js, but we'll deliver the same premium quality on the existing stack — all libraries requested work identically). Framer Motion + Lenis for motion, shadcn for primitives, Lucide for icons.

## Brand foundation (locked from logo + brief)

- Primary Blue `#2387DB`, Primary Green `#6DBE2E`, Dark Navy `#111827`
- Backgrounds: `#FFFFFF` / `#F8FAFC`, Borders `#E5E7EB`, Text `#111827` / `#6B7280`
- Signature gradient: Blue → Green (used sparingly — accents, underlines, single hero glow)
- Typography pairing: **Fraunces** (editorial display, hero + section titles, 72–110px) + **Inter Tight** (UI/body, 17px). Loaded via `<link>` in `__root.tsx`, registered in `@theme` in `src/styles.css`.
- Spacing scale: max-w 1440, section padding 140px desktop / 96 tablet / 72 mobile. Radii 24 (cards) / 32 (images). Grid gap 32.
- Texture system: blueprint grid SVG, hairline construction line drawings, subtle noise, soft blue→green glows — used as background accents, never decoration-for-decoration.

## Information architecture

Single long-form homepage assembled from distinct, non-repeating section layouts, plus dedicated routes for shareable content (each gets unique SEO head):

```text
/                       Home (all sections below)
/about                  Story, mission, leadership
/services               All 6 services, expandable detail
/services/$slug         Per-service editorial page
/projects               Filterable grid (completed + ongoing)
/projects/$slug         Project case study
/blog, /blog/$slug      Articles
/contact                Full contact + map + form
```

All routes wired with unique `head()` (title, description, og:title/description, og:image from hero). Root sets defaults + notFound + error boundaries; router sets `defaultErrorComponent`.

## Homepage section sequence (each layout intentionally distinct)

1. **Navbar** — transparent → glass blur on scroll, logo left, center nav, "Get Free Consultation" CTA right, animated underline, magnetic mobile sheet.
2. **Hero** — full viewport split. Left: eyebrow chip, 96px display headline "Building Tomorrow's Infrastructure, Today.", paragraph, 2 CTAs, trust row (Years / Projects / Clients). Right: large architectural photo with parallax, floating stat card, glass "Free Consultation" card overlay, animated blueprint grid + drawn construction lines, soft blue→green glow, subtle particle field, mouse-tilt.
3. **Client marquee** — infinite scroll of client names (KR Fuels, KR Gases, SR Craft, Lasan Healthcare, KP Transports, Suriyan Mark, Saranathan College, Dr. Vasudevan Hospital), grayscale → color on hover.
4. **About (editorial split)** — oversized image left, right-rail story (Mission / Vision / Values) with vertical hairline divider and animated counters (Est. 2021, projects, sqft, clients).
5. **Why KP — Bento grid** — asymmetric 4-tile bento: Quality Assurance, Experienced Engineers, On-Time Delivery, Industrial Expertise, Latest Technology, Safety Standards, Customer Satisfaction. Each tile unique size/treatment; hover lift + icon micro-rotation.
6. **Services — horizontal expandable panels** — 6 vertical panels that expand on hover/click revealing image + benefits + arrow (Residential, Commercial, Industrial, Steel Structure, Infrastructure, Turnkey). No card repetition.
7. **Our Expertise — editorial timeline** — large engineering illustration + 5-step animated connector (Planning → Design → Execution → Quality → Delivery).
8. **Featured Projects — luxury masonry** — category filters (Industrial / Commercial / Residential / Hospital / Infrastructure), variable-height cards, hover zoom + overlay metadata (Location, Area, Status, Type).
9. **Ongoing Projects — timeline cards** — progress bars, % completion, location pills, reveal on scroll. Seeded with Apartment G+3 Trichy, Hospital Trichy 150k sqft, Hospital Chidambaram 20k sqft.
10. **Completed Projects — editorial grid** — large photography, facts row, hover transitions. Seeded with 6 real completed projects from brief.
11. **Quality & Safety — blueprint infographic** — blueprint-grid background, ISO-inspired diagram, twin process columns (Quality / Safety / Inspection).
12. **Project Stats — counters band** — Years, Completed, Industrial, Clients, Sqft.
13. **Work Process — horizontal timeline** — animated drawn line across 6 steps (Planning, Design, Engineering, Construction, Inspection, Handover).
14. **Testimonials — premium slider** — large card, client logo, photo, optional video poster.
15. **FAQ** — minimal accordion, large spacing, animated chevron + content blur-in.
16. **Blog teaser** — 3 modern article cards, thumbnail, category, reading time, author.
17. **Contact CTA banner** — full-bleed construction image, dark navy overlay, 88px headline, two CTAs.
18. **Contact** — split: left details (Phone, Email, Address, Hours, Google Map embed); right glass enquiry form (React Hook Form + Zod).
19. **Footer** — dark navy, large wordmark, newsletter, link columns (Quick / Services / Projects / Legal), social, copyright.

## Motion system

Centralized in `src/lib/motion.ts` — shared variants: `fadeUp`, `blurReveal`, `staggerChildren`, `parallaxY`, `textRevealMask`, `counterCountUp`, `drawSvgPath`, `magneticHover`. Lenis smooth scroll mounted once in `__root.tsx`. Scroll-linked transforms via `useScroll` + `useTransform`. No animation reused across more than 2 section types — each section has at least one signature motion.

## Component architecture

```text
src/
  routes/                    home + sub-routes + api
  components/
    layout/        Navbar, Footer, Container, SectionHeader
    home/          Hero, Marquee, About, BentoWhy, ServicesPanels,
                   ExpertiseTimeline, FeaturedProjects, OngoingProjects,
                   CompletedProjects, QualitySafety, StatsBand,
                   WorkProcess, Testimonials, FAQ, BlogTeaser, ContactCTA
    ui/            shadcn primitives (button, accordion, dialog, sheet, form, input, textarea)
    motion/        FadeUp, BlurIn, MaskedText, MagneticButton, Counter,
                   BlueprintGrid, NoiseOverlay, GradientGlow, DrawnLine
  lib/             motion.ts, utils.ts, seo.ts, content/ (typed seed data
                   for services, projects, testimonials, faqs, posts)
  hooks/           useLenis, useInView, useMouseParallax, useMediaQuery
  assets/          logo, hero, project photography (generated)
  styles.css       @theme tokens (colors, fonts, radii, shadows)
```

All page copy reads from typed modules in `src/lib/content/*` so a future admin panel (Cloud-backed) can swap them for DB-driven sources without touching components. Schemas align with the admin scope doc (SEO meta, Blogs, Gallery, Projects, Completed/Ongoing, Location pages, Enquiries).

## Imagery

Generate premium architectural photography for hero, about, project cards, CTA banner, blog teasers via `imagegen` (standard tier, cinematic construction/architecture prompts — no stock-photo cliché, no orange hi-vis tropes). Logo extracted from the uploaded PDF and saved to `src/assets/`. SVG blueprint grid + construction line drawings authored inline.

## Forms & integrations

Contact + Newsletter use React Hook Form + Zod. Submission posts to a TanStack server function that, once Lovable Cloud is enabled (proposed in a follow-up step), writes to an `enquiries` table. For this build, the form validates and shows success state — backend wiring is a separate plan once Cloud is enabled.

## SEO & a11y

Per-route `head()` with full OG/Twitter + JSON-LD (`Organization`, `LocalBusiness` for Trichy HQ, `BreadcrumbList`, `Article` on blog). Semantic landmarks, single H1 per route, alt text on every image, focus rings on all interactive elements, reduced-motion fallback for all Framer variants.

## Build sequence

1. Tokens + fonts + `styles.css` + `__root.tsx` head/links + Lenis provider.
2. Layout shell: Navbar, Footer, Container, SectionHeader, motion primitives, blueprint/noise/glow backgrounds.
3. Generate hero + project + CTA imagery in parallel.
4. Home sections 1–10 (hero through ongoing/completed projects).
5. Home sections 11–19 (quality through footer).
6. Sub-routes: `/about`, `/services`, `/services/$slug`, `/projects`, `/projects/$slug`, `/blog`, `/blog/$slug`, `/contact` — each with unique head + content.
7. Responsive QA at 1440 / 1024 / 768 / 390, reduced-motion pass, Lighthouse polish.

## Technical notes (for the developer audience)

- Stack is TanStack Start v1 (not Next.js) — App Router semantics map cleanly to file-based routes under `src/routes/`. All requested libraries (Framer Motion, Lenis, shadcn, Lucide, RHF) work identically.
- Tailwind v4: tokens in `src/styles.css` `@theme`, no `tailwind.config.js`, fonts loaded via `<link>` in root head.
- Lenis mounted client-side only in a `useEffect` to avoid SSR `window` access.
- All counters/parallax wrapped in `useInView` + `prefers-reduced-motion` guard.

Please confirm and I'll build.
