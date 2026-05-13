@ui-designer.md

# Archangel — Creative Agency Portfolio & Proposals

> A portfolio landing page and proposal intake site for a creative agency. Phase 1 is the portfolio landing page (ship ASAP). Phase 2 is a proposal request form for prospective clients.

## Branching & Deployment Workflow

**All pushes go to `dev`. Never touch `main` directly. Only merge to `main` when explicitly asked to go live.**

```
local work  →  push to dev  →  Vercel preview auto-builds  →  review it  →  happy?  →  merge to main  →  production updates
```

- **Active dev branch**: `dev` — ALL pushes go here, always
- **Production branch**: `main` — only merged into when explicitly told to deploy/go live
- **Vercel account**: playerdave@daisychainsd.com (same as Daisy Chain site)
- **Preview URL**: Vercel auto-generates preview URLs on `dev` pushes
- **Production URL**: TBD (custom domain later)
- **Local dev server**: `npm run dev` (Turbopack, localhost:3000)
- **Before merging to main**: run `npm run build` locally to catch TypeScript/build errors
- **Merging to main** (only when ready to go live):
  ```bash
  git checkout main && git merge dev && git push origin main && git checkout dev
  ```

## Stack

- **Next.js** (App Router, Turbopack, TypeScript)
- **Tailwind CSS v4** — uses `@import "tailwindcss"` syntax (not v3 `@tailwind` directives)
- **Vercel** — hosting + serverless functions
- **GitHub** — repo: `archangel` (to be created under PD's account)

## Architecture

### Phase 1: Portfolio Landing Page

Single-page portfolio site. Design is being built in Claude Design — implementation will match the design exactly.

**Routes:**

| Route | Purpose |
|---|---|
| `/` | Portfolio landing page — hero, work samples, about, contact |

**Key decisions:**
- Static content initially (no CMS) — portfolio pieces can be hardcoded or pulled from a data file
- Images optimized and served from `/public` or a CDN
- Responsive: mobile-first, must look great on all devices
- Performance: fast load, minimal JS, no unnecessary dependencies

### Phase 2: Proposal Request Form

Client intake form for work-for-hire proposals.

**Routes:**

| Route | Purpose |
|---|---|
| `/proposal` | Proposal request form |
| `/api/proposal` | Server action / API route to handle form submission |

**Form fields (draft — refine when we build):**
- Name
- Company / Organization
- Email
- Phone (optional)
- Project type (dropdown or multi-select)
- Budget range
- Timeline
- Project description
- How did you hear about us

**Backend options (decide when we get to Phase 2):**
- Email notification on submission (Resend)
- Store submissions (Google Sheets via gws, or Supabase, or Vercel Postgres)
- Confirmation email to the submitter

## Design System

**This project has its OWN design system — it is NOT Daisy Chain's brand.** Archangel is a separate creative agency with its own identity. The design is being created in Claude Design and will be the source of truth.

Once the design is finalized:
- Extract colors, fonts, spacing, and radii into CSS custom properties in `globals.css`
- Document the design tokens here
- All UI must use these tokens — no arbitrary values

### UI/UX Decision-Making

When making **any UI or visual design decision** — layout, spacing, component shape, color usage, interaction patterns, accessibility — consult `ui-designer.md` in the project root. Follow its execution flow for structured design thinking.

Additionally, reference the Daisy Chain site's design system approach (at `/Users/pd/Projects/daisychain-site/design-system/`) as a **process model** — not for its specific brand tokens, but for HOW it structures design decisions:
- Token-driven CSS (every color/radius/font is a variable, never arbitrary)
- Responsive breakpoints with fluid scaling (`clamp()`)
- Motion gated behind `@media (hover: hover)` and `prefers-reduced-motion`
- Accessibility: focus-visible rings, contrast ratios, heading hierarchy
- Scoped transitions (never `transition-all`)

### Universal design rules (carry over from DC experience)

- No `transition-all` — always scope transition properties
- Hover states only on real hover pointers: `@media (hover: hover)`
- `prefers-reduced-motion` kills decorative animation
- Focus-visible rings for keyboard navigation
- WCAG AA contrast minimum on all text
- All images use proper alt text
- No stock iconography (Heroicons, FontAwesome, etc.) — custom or none
- Mobile-first responsive design
- Performance: optimize images, minimize JS, lazy-load below-fold content

## Git Config

```bash
git config user.email "playerdave@daisychainsd.com"
```

## What's Not Done Yet

- [ ] Design finalized in Claude Design
- [ ] GitHub repo created
- [ ] Next.js project scaffolded
- [ ] Connected to Vercel
- [ ] Design system tokens extracted to CSS
- [ ] Phase 1: Portfolio landing page built
- [ ] Phase 1: Deployed to Vercel
- [ ] Phase 2: Proposal form designed
- [ ] Phase 2: Proposal form built + backend
- [ ] Phase 2: Deployed
- [ ] Custom domain connected
