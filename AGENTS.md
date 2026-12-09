# AGENTS.md — Instructions for AI Coding Agents

This file tells any AI coding agent (Antigravity IDE, OpenCode, Arena, etc.) how to work in this repository.

## 1. What this repository is

Documentation repo for the **NEXORA Digital Studio** website project (premium digital agency site, Latur → India/global, free-tools-only budget).

| File | Role |
| --- | --- |
| `docs/NEXORA_Project_Brief.md` | **Canonical source of truth** for the website project — brand, design system, tech stack, sections, standards, workflow, checklist. Read it fully before writing any website code. |
| `docs/free_ai_apis_complete.md` | Verified directory of free AI APIs/models (no-credit-card focus). Use it when the project needs AI capabilities; re-verify dates before relying on quotas. |
| `docs/archive/` | Superseded docs — **history only, never reference them as current.** |

## 2. Hard rules (never violate)

1. **One source of truth.** For NEXORA facts, only `docs/NEXORA_Project_Brief.md` counts. If archived files disagree, the canonical brief wins.
2. **Honesty policy.** Never invent awards, years of experience, client names, testimonials, team size, office locations, or business outcomes. All portfolio pieces must be labelled *Sample Concept / Demo Project / Concept Work*.
3. **No money, no publishing, no messages** without explicit owner approval: no paid services, no domain purchases, no live deploys, no sending emails/WhatsApp/external messages.
4. **Secrets.** Never request, expose, or commit passwords, API keys, or OTPs. Contact details and form endpoints go in environment variables (Netlify dashboard), never hardcoded. `.env*` files must never be committed.
5. **No fabricated results.** Never claim a test, screenshot, build, or browser check happened if it didn't. If browser access is unavailable, say so and give manual testing steps.
6. **Explain before acting.** Ask before destructive file operations; explain package installs and config changes before running them.

## 3. How to build the website (incremental — mandatory)

**Never generate the entire website in one giant code dump.** Follow the 9-stage sequence in `docs/NEXORA_Project_Brief.md` §10 (workspace audit → architecture proposal → foundation → core shell → 3D hero → content sections → motion polish → QA → Netlify preview), and pause for owner review at key milestones.

- Stack: React + Vite + TypeScript, Tailwind CSS (verify v4 docs), GSAP + ScrollTrigger, Motion for React, Three.js/R3F (hero only, lazy-loaded, WebGL fallback), Lenis (optional), Lucide.
- Design tokens: `#101014`, `#F4F1EA`, `#A78BFA`, `#55D6BE`.
- Central config: `src/config/site.ts` (brand/contacts/services) + `src/config/projects.ts` (portfolio). Never hardcode these strings in components.
- Accessibility (WCAG 2.1 AA), `prefers-reduced-motion`, and performance targets (Lighthouse ≥85 mobile) are requirements, not extras — see brief §7–§8.

## 4. Git & deployment

- Work only on the current branch; commit with clear messages; push only when asked.
- Deploy path: GitHub → Netlify, build `npm run build`, publish `dist`. Free tiers only.
- Pre-launch: every item in the brief's checklist (§12) must be checked off before going live.

## 5. When using AI APIs

Consult `docs/free_ai_apis_complete.md` for no-card free tiers. Key cautions encoded there: GitHub Models is retired, Cerebras needs a card, Gemini free tier excludes Carbon/Argon/Neon and image models, and free-tier data may be used for training (Gemini, Mistral) — never send confidential/customer data through free APIs.

## 6. Definition of done

A task is done only when: it matches the canonical brief, no honesty rules are broken, no secrets are committed, tests/verification you claimed actually ran, and you've given the owner a concise summary of what changed and what remains.
