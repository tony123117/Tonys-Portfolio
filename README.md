# Anthony Arum — Editorial Portfolio

A light, typography-led personal website. Built to feel like a considered editorial piece rather
than a template — white space, massive headlines, a single blue accent, and motion that stays
quiet and precise.

## Tech stack

- **Next.js 15** (App Router, Turbopack) + **TypeScript**
- **TailwindCSS 4** — design tokens in `globals.css`
- **Framer Motion** — scroll storytelling, reveals, shared-layout, micro-interactions
- **Lenis** — buttery smooth scrolling
- **react-icons** — Feather icon set
- **shadcn/ui**-style conventions — `cn()` util + primitives in `src/components/primitives.tsx`

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Design system

| Token | Value | Used for |
| --- | --- | --- |
| `paper` | `#F8F8F6` | page background (warm off-white) |
| `surface` | `#FFFFFF` | cards |
| `fog` | `#F4F4F2` | alt section / soft fill |
| `smoke` | `#E5E7EB` | borders & hairlines |
| `ink` | `#111111` | primary headings, dark buttons |
| `ink-soft` | `#1F1F1F` | secondary headings |
| `graphite` | `#444444` | body text |
| `muted` | `#6B7280` | muted text & labels (AA-safe) |
| `mist` | `#8A8A8A` | icons, large inactive text |
| `accent` | `#2563EB` | the one blue — links, active states, highlights |
| `night` | `#1E1E20` | dark navigation surface |

Shadows are soft and layered (`shadow-soft`, `shadow-lift`) — elevated, never glowing. All text
meets WCAG AA against its background.

Typefaces: **Inter** (display + body), **Instrument Serif** (italic accent), **JetBrains Mono**
(metadata/labels). All set in `src/app/layout.tsx` and `globals.css`.

## Customizing

Almost every piece of content lives in **one file**: `src/lib/data.ts`

| Thing | Where |
| --- | --- |
| Name, tagline, email, availability | `PROFILE` |
| Rotating job titles | `ROLES` |
| About timeline (years, milestones, stats) | `MILESTONES` |
| Capability groups (name, description, skills) | `SKILL_GROUPS` |
| Projects (stats, tech, highlights, device) | `PROJECTS` |
| Experience timeline | `EXPERIENCE` |
| Social links | `SOCIALS` |

### Your profile picture

Drop a 4:5 (portrait) photo at **`public/me.jpg`**. It is masked behind an arch and framed with
a soft light. Without the file, a designed monogram placeholder is shown instead (so nothing ever
looks broken).

> Tip: a head-and-shoulders shot on a plain, bright background works best behind the arch mask.

## Architecture

```
src/
  app/            layout, page, global styles
  components/
    effects/      background wash, custom cursor
    portrait      arch-masked editorial portrait
    device-mockup laptop / phone mockups (renders mock-ui screens)
    mock-ui       light-theme mock app screens (dashboard, editor, menu, shop, wallet)
  sections/       hero, about, skills, projects, experience, contact
  hooks/          media queries, magnetic, ripple, scramble
  lib/            data, utils
```

## Performance & accessibility

- No heavy 3D dependencies; the entire page is `transform`/`opacity` composited motion.
- Respects `prefers-reduced-motion` (heavy animations are skipped).
- Custom cursor is disabled on touch devices; layouts adapt to mobile.
- Smoke-tested headless on desktop (1440×900) and mobile (390×844): zero console errors, zero
  horizontal overflow.

## Deploy

```bash
npm run build
# then deploy the .next output to Vercel, Netlify, etc.
```
