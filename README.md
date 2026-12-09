# NEXORA — Web Project

The **NEXORA Digital Studio** website — a premium digital agency portfolio site for a creative studio in Latur, Maharashtra, India — plus its project documentation.

## Repository layout

| Path | What it is |
| --- | --- |
| `src/` | Website source (React + Vite + TypeScript + Tailwind CSS) |
| `docs/NEXORA_Project_Brief.md` | **Canonical source of truth** — brand, design system, tech stack, sections, standards, workflow, checklist |
| `docs/free_ai_apis_complete.md` | Verified guide to free AI APIs & models (Dec 2026) |
| `docs/archive/` | Superseded earlier briefs/API notes (history only) |
| `AGENTS.md` | Instructions for AI coding agents working in this repo (`agent.md` is a lowercase pointer) |

## Quick start

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
```

## Key facts

- **Stack:** React + Vite + TypeScript, Tailwind CSS, design tokens `#101014` / `#F4F1EA` / `#A78BFA` / `#55D6BE`.
- **Current build scope (owner-approved):** MVP — Nav, Hero (static first, 3D later), Services, Work (sample concepts), Contact, Footer. English copy, "Request a Quote" CTA only (no prices), placeholder contact details.
- **Deployment:** GitHub → Netlify free tier (`npm run build` → `dist`). No paid services without explicit owner approval.
- **Honesty policy:** no invented awards, clients, testimonials, or credentials. All portfolio pieces labelled *Sample Concept*.
- **Legal:** the NEXORA name, domain, and social handles are **not yet legally cleared** — verify before commercial launch.

## Maintenance

Free AI API quotas change fast — re-verify `docs/free_ai_apis_complete.md` against provider pages periodically (each entry carries a verification date).
