## Scope

Three changes across the site:

### 1. Working Contact inquiry form
- Enable Lovable Cloud (provisions Postgres + server runtime).
- Migration: create `public.inquiries` table (id, name, email, phone, service, message, status default `'new'`, created_at). Add GRANTs, enable RLS, allow `anon` INSERT only; SELECT/UPDATE restricted to `admin` role via `has_role`.
- Server function `submitInquiry` in `src/lib/inquiries.functions.ts`:
  - Zod validation (name 2–100, email, phone optional regex, service enum, message 10–1000, all trimmed).
  - Inserts via publishable-key server client.
  - Returns `{ ok, id }` or typed error.
- Wire `src/routes/contact.tsx` form to `useServerFn(submitInquiry)` with React Hook Form + zodResolver. Show inline field errors, disable submit while pending, keep the existing success state on resolve, toast on failure. Mirror the same zod schema on client and server (shared in `src/lib/inquiries.schema.ts`).
- No admin UI in this pass — inquiries land in the DB for admin review (admin panel comes later per brief).

### 2. Unified lightbox component
- New `src/components/ui/Lightbox.tsx`: controlled `open`, `images: { src, alt, caption? }[]`, `index`, `onIndexChange`, `onClose`.
- Features: focus trap, Esc/←/→ keys, click backdrop to close, prev/next buttons, counter, caption, prefetch neighbors, body scroll lock, `role="dialog"` + `aria-modal`, returns focus to trigger on close, `prefers-reduced-motion` aware.
- Refactor `src/routes/gallery.tsx` and `src/routes/projects.completed.tsx` to consume it; delete their bespoke viewers.

### 3. Tighten section sizing site-wide
Sections currently use oversized vertical rhythm and display type. Reduce globally rather than per-page:
- In `src/styles.css`: shrink section padding utility (e.g. `py-32/40` → `py-16 md:py-20`), reduce display font scale (`--text-display`, `--text-hero` down ~20–25%), tighten container max-width where it reads as empty.
- Sweep route files (`index`, `about`, `strengths-services`, `projects.*`, `gallery`, `contact`) to:
  - Replace `min-h-screen` hero shells with `min-h-[70vh]` or auto.
  - Drop hero/section padding one step (`py-40` → `py-24`, `py-32` → `py-20`, `py-24` → `py-16`).
  - Reduce heading sizes one step (`text-8xl` → `text-6xl`, `text-7xl` → `text-5xl`, etc.) while keeping editorial hierarchy.
  - Tighten gaps in bento/masonry grids (`gap-8` → `gap-5`).
- Keep brand colors, fonts, layouts, and animations untouched — only spacing/scale.

## Technical notes
- Lovable Cloud must be enabled before the migration; without it `submitInquiry` has nowhere to write.
- Form posts via TanStack `createServerFn` (same-origin, no CORS). Public submit endpoint — rate-limiting is out of scope unless requested; honeypot field added as light spam guard.
- Lightbox lives in `src/components/ui/` so future pages (e.g. project detail) can reuse it.

## Out of scope
- Admin dashboard / inquiry inbox UI.
- Email notifications on new inquiry (can add via Resend connector later).
- Visual redesign of any section — only size/spacing.
