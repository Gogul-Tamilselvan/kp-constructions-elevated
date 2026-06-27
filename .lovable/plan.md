
# Multi-page Restructure for KP Constructions

Convert the current long-scroll homepage into a true multi-page site. Each page gets its own route file, its own `head()` metadata, and a **distinct layout language** — no two pages share the same composition, hero treatment, or section rhythm.

## Route map

```
src/routes/
  __root.tsx              → shared Navbar + Footer + Lenis
  index.tsx               → Home (/)
  about.tsx               → About Us (/about)
  strengths-services.tsx  → Strengths & Services (/strengths-services)
  projects.tsx            → Projects layout (/projects) with <Outlet/>
  projects.index.tsx      → redirect → /projects/completed
  projects.ongoing.tsx    → Ongoing Projects (/projects/ongoing)
  projects.completed.tsx  → Completed Projects (/projects/completed)
  gallery.tsx             → Gallery (/gallery)
  contact.tsx             → Contact Us (/contact)
```

## Navbar

Replace anchor links with `<Link>` routes. The **Projects** item becomes a dropdown menu (hover on desktop, tap-expand on mobile) with two children: *Ongoing Projects* and *Completed Projects*. Active route gets an underline indicator.

## Distinct layout per page

Each page uses a different signature composition so the site doesn't feel templated:

| Page | Layout signature |
|---|---|
| **Home** | Keep existing split hero + condensed teasers (services preview, 3 featured projects, CTA). Trim duplicate sections that now live on dedicated pages. |
| **About Us** | Editorial magazine layout: oversized Fraunces headline, two-column text + pull-quote, founder/leadership strip, timeline of milestones, stats band, values triptych. No hero image — typography-led. |
| **Strengths & Services** | Left **sticky vertical tab rail** (strengths list) + right scroll-synced content panels with icon + benefit grid. Below: full-bleed horizontal services accordion (reuses `ServicesPanels` component). Process timeline at the bottom. |
| **Projects (layout)** | Shared page chrome: full-bleed banner with switcher pills (Ongoing / Completed) acting as sub-nav, then `<Outlet />`. |
| **Ongoing** | Vertical alternating zigzag cards (image left/right) with large progress rings, live status chip, milestone list. |
| **Completed** | Asymmetric **masonry grid** with category filter chips and lightbox-style detail expansion. Uses existing project images. |
| **Gallery** | Pinterest-style **broken-grid masonry** (varied aspect ratios), category filter (Industrial / Commercial / Residential / Steel / Sites), click-to-open lightbox with keyboard nav. |
| **Contact Us** | **Split-screen 50/50**: left = dark `#111827` panel with large wordmark, contact cards (phone/email/hours), socials, embedded map. Right = light glass form panel. Full viewport height, no traditional sections above. |

## SEO

Each route declares its own `head()` with unique `title`, `description`, `og:title`, `og:description`. Leaf project/gallery pages add `og:image` from a representative image. Root `head()` keeps site-wide favicon + theme-color only (no `og:image`).

## Reuse

Existing components stay and are reorganized:
- `Hero`, condensed previews → home
- `About`, `ExpertiseTimeline` → about
- `ServicesPanels`, `WhyBento`, `WorkProcess`, `QualitySafety` → strengths-services
- `FeaturedProjects` → completed (with filter expanded)
- `OngoingProjects` → ongoing (expanded to vertical zigzag)
- `Contact`, `ContactCTA` → contact
- New `GalleryMasonry` + `Lightbox` components for /gallery
- New `ProjectsSubnav` for /projects layout
- New `NavDropdown` for Projects menu

## Technical notes

- `projects.tsx` parent renders `<Outlet />` only (layout route pattern).
- `projects.index.tsx` uses `loader` with `redirect({ to: '/projects/completed' })`.
- Navbar dropdown: Radix `NavigationMenu` for accessibility + Framer Motion for reveal.
- Page transitions: light fade/slide via Framer Motion `AnimatePresence` keyed by `location.pathname` in `__root.tsx`.
- All internal links migrate from `href="#section"` to `<Link to="/...">`.

## Out of scope

- Admin panel, CMS wiring, real backend (content stays in `src/lib/content.ts`).
- Project detail pages (`/projects/$slug`) — can be added later.
