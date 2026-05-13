@ui-designer.md

# Archangel — Creative Studio Portfolio & Proposals

> Portfolio site + proposal intake for a creative direction agency serving musical artists (DJs, rappers, producers). Single-page editorial design with Supabase-backed content.

## Infrastructure

### GitHub
- **Repo**: `daisychainsd/archangel-site`
- **Branches**: `dev` (all work) → `main` (production only)
- **Git email**: `playerdave@daisychainsd.com`

### Vercel
- **Project**: `archangel` (scope: `playerdave-1800s-projects`)
- **Production URL**: https://archangel-eosin.vercel.app
- **Deploy**: `npx vercel deploy --prod` or push to dev for preview
- **Env vars set**: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Supabase
- **Project**: `archangel`
- **URL**: `https://fzgxzhprwaxlmjwbmrsh.supabase.co`
- **Storage bucket**: `portfolio` (public, for images + videos)

### Branching & Deploy Workflow
```
local work → push to dev → Vercel preview → review → merge to main → production
```

- **Before merging to main**: run `npm run build` locally
- **Merging to main** (only when told to go live):
  ```bash
  git checkout main && git merge dev && git push origin main && git checkout dev
  ```

## Stack

- **Next.js 16** (App Router, Turbopack, TypeScript)
- **Tailwind CSS v4** — `@import "tailwindcss"` syntax
- **Supabase** — Postgres DB + Storage (images/videos)
- **Vercel** — hosting + serverless

## Database Schema

### `services` — the service buckets displayed on the site
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| name | text | e.g. "Graphic Design" |
| slug | text | unique, e.g. "graphic-design" |
| summary | text | one-line description |
| sort_order | int | display order |

### `projects` — portfolio work
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| title | text | project name |
| client | text | nullable |
| year | int | |
| service_id | uuid | FK → services |
| description | text | nullable |
| featured | boolean | true = shows on homepage Selected Works |
| sort_order | int | display order |

### `project_media` — images and videos per project
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| project_id | uuid | FK → projects (cascade delete) |
| storage_path | text | filename in `portfolio` bucket |
| alt_text | text | nullable |
| is_cover | boolean | true = used as tile image on homepage |
| type | text | `'image'` or `'video'` |
| sort_order | int | display order |

### `proposals` — Phase 2 client intake form submissions
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| name | text | |
| email | text | |
| company | text | nullable |
| phone | text | nullable |
| project_type | text | |
| budget_range | text | |
| timeline | text | |
| description | text | |
| referral_source | text | |
| status | text | default: 'new' |

### RLS Policies
- **services, projects, project_media**: public SELECT
- **projects, project_media**: public INSERT (for CLI/admin use — lock down later with auth)
- **proposals**: public INSERT (form submissions)
- **storage/portfolio**: public SELECT, authenticated INSERT/UPDATE/DELETE

## Adding Content

### Via CLI (Claude can do this)
1. Upload image: `curl -X POST .../storage/v1/object/portfolio/filename.jpg`
2. Create project: `POST /rest/v1/projects` with `featured: true`
3. Link media: `POST /rest/v1/project_media` with `is_cover: true`

### Via Supabase Dashboard (manual)
1. **Storage** → `portfolio` bucket → drag & drop images/videos
2. **Table Editor** → `projects` → Insert Row (set `featured = true` for homepage)
3. **Table Editor** → `project_media` → Insert Row (set `storage_path` to filename, `is_cover = true`)

### Via local files
Drop images in `/Users/pd/Dropbox/Archangel/Select works/` and ask Claude to upload them. HEIC files get auto-converted to JPG.

## Design System

**This is NOT Daisy Chain's brand.** Archangel has its own identity.

### Palette (inverted / dark mode)
- `--paper`: #1A1A1A (dark background)
- `--ink`: #F4F1EC (light text)
- `--olive`: #7A8450 (section markers)
- `--blue`: #7FA8C9 (category labels)
- `--orange`: #E89A6B (highlights)

### Typography
- **Display/serif**: Instrument Serif (italic) — hero, section headers
- **Mono**: JetBrains Mono — labels, metadata, UI elements
- **Sans**: Hanken Grotesk — body text
- **Tagline**: Helvetica Neue 600 — "Creative Studio"

### Key Design Rules
- No `transition-all` — scope transition properties
- Hover states: `@media (hover: hover)` only
- `prefers-reduced-motion` kills decorative animation
- WCAG AA contrast minimum
- No stock iconography
- Custom crosshair cursor on desktop, hidden on touch
- SVG grain overlay at 18% opacity

## Site Structure (Single Page)

1. **Hero** — ARCHANGEL (flat serif italic) + "Creative Studio" tagline
2. **Selected Works** — asymmetric grid of featured projects from Supabase (hidden if empty)
3. **Services for Hire** — inverted bar header + bucket rows with hover invert
4. **About, briefly** — inverted bar header + serif paragraph
5. **Footer** — studio info, contact, channels

## File Structure

```
src/
  app/
    layout.tsx       — fonts (next/font/google), grain, cursor
    page.tsx         — landing page (server component, fetches from Supabase)
    globals.css      — full design system
  components/
    cursor.tsx       — custom crosshair cursor (client component)
    grain.tsx        — SVG grain overlay
    placeholder.tsx  — colored placeholder blocks for empty tiles
    reveal.tsx       — scroll-triggered reveal animation (client component)
  lib/
    data.ts          — Supabase queries (getServices, getFeaturedProjects)
    supabase.ts      — Supabase client + getImageUrl helper
```

## What's Done

- [x] GitHub repo (daisychainsd/archangel-site)
- [x] Next.js scaffolded + deployed to Vercel
- [x] Design implemented (dark editorial, single page)
- [x] Supabase connected (services, projects, media, proposals tables)
- [x] Storage bucket for portfolio images/videos
- [x] Content pipeline working (upload → DB → site)

## What's Left

- [ ] Phase 2: Proposal request form (`/proposal` route)
- [ ] Email notifications on proposal submission (Resend)
- [ ] Auth for admin content management (lock down INSERT policies)
- [ ] Custom domain
- [ ] Real content: more portfolio pieces, final copy, contact info
