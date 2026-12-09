# NEXORA — Web Project

Documentation repository for the **NEXORA Digital Studio** website — a premium digital agency portfolio site for a creative studio based in Latur, Maharashtra, India.

## Contents

| File | What it is |
| --- | --- |
| [`NEXORA_Project_Brief.md`](./NEXORA_Project_Brief.md) | ** canonical single source of truth** — merged project brief (v3.0): brand, audience, design system, tech stack, sections, accessibility/performance standards, honesty policy, AI-agent workflow, deployment, pre-launch checklist |
| [`free_ai_apis_complete.md`](./free_ai_apis_complete.md) | **Verified guide to free AI APIs & models (Dec 2026)** — standing free tiers with no credit card required, gateways, image/audio APIs, and a "looks free but isn't" warning list |
| [`archive/`](./archive/) | Superseded earlier versions of the briefs and API guides (kept for history) |

## Key facts

- **Stack:** React + Vite + TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Motion for React, Three.js/R3F (hero only), Lenis (optional), Lucide icons.
- **Deployment:** GitHub → Netlify free tier (`npm run build` → `dist`). No paid services without explicit owner approval.
- **Budget:** free tools only.
- **Honesty policy:** no invented awards, clients, testimonials, or credentials. All portfolio pieces labelled *Sample Concept / Demo Project*.
- **Legal:** the NEXORA name, domain, and social handles are **not yet legally cleared** — verify before commercial launch.

## History

The original three overlapping project briefs and two free-AI-API notes were consolidated into the two canonical files above on 8 December 2026. Notable corrections made during consolidation:

- GitHub Models (listed as free in the old notes) was **retired on 30 July 2026**.
- Cerebras' no-card free tier **ended in July 2026** (now a card-gated $5 trial).
- Gemini 2.5 Pro/Flash are deprecated; current free models are Gemini 4 Hydrogen,3.8/3.6 Flash, Flash-Lite variants, and Gemma 4.
- The old briefs disagreed on the config file (`brand.ts` vs `site.ts`) — the merged brief fixes it to `src/config/site.ts` + `src/config/projects.ts`.

## Maintenance

Free AI API quotas change fast — re-verify `free_ai_apis_complete.md` against provider pages periodically (each entry carries a verification date).
