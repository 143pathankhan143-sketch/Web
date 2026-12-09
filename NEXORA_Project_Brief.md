# NEXORA — Canonical Project Brief (v3.0)

**Status:** This file is the SINGLE source of truth for the NEXORA website project. It merges and supersedes the three earlier briefs (`NEXORA_Complete_Project_Brief.md`, `NEXORA_Complete_Project_Brief-v2.md`, `NEXORA — Improved Project Brief.md`), which are archived in `archive/`.

**Last updated:** 8 December 2026

**Project type:** Premium digital agency portfolio website
**Brand name:** NEXORA
**Brand descriptor:** Digital Studio
**Tagline:** Design. Develop. Deliver.
**Visual direction:** Hybrid Premium — futuristic technology paired with luxury minimalism
**Primary development environment:** Google Antigravity IDE
**Preferred deployment:** Netlify, connected to GitHub
**Budget policy:** Free tools and free hosting tiers only. Do not purchase domains, subscriptions, or paid services without explicit owner approval.

> ⚠️ **Legal note:** Domain, social-handle, and trademark availability must be verified before commercial launch. The name NEXORA has not been legally cleared.

---

## 1. Project Vision & Positioning

Build NEXORA as a modern, trustworthy, high-craft digital studio website — never a generic template or a cluttered, over-animated showcase.

- **First impression:** cinematic, memorable, and confident.
- **Core demonstration:** strong visual design, clean frontend engineering, purposeful motion, and lightweight 3D interaction — while staying fast and usable on everyday mobile devices.
- **Geographic reach:** built to resonate with local business owners in **Latur, Maharashtra**, as well as clients across **India and international markets**.
- **Tone of voice:** clear, practical, and jargon-free so non-technical business owners immediately understand how NEXORA helps them grow.

## 2. Brand Identity & Configuration

| Attribute | Value |
| --- | --- |
| Name | NEXORA |
| Descriptor | Digital Studio |
| Tagline | Design. Develop. Deliver. |
| Visual direction | Hybrid Premium — futuristic tech + luxury minimalism |
| Primary IDE | Google Antigravity IDE |
| Deployment | Netlify via GitHub |
| Budget | Free tools only; no paid services without explicit approval |

**Central configuration (resolves the earlier brand.ts vs site.ts conflict):**

- `src/config/site.ts` — brand name, descriptor, tagline, contact placeholders, social links, and service data. **One place to update the brand.**
- `src/config/projects.ts` — portfolio/project data (titles, images, descriptions, categories, concept labels).
- Never hardcode contact details or brand strings in components; always import from config.

**Brand rules:**

- Start with a clean **typographic wordmark** only. Do not invent a registered logo, mark `™`/`®`, or claim trademark ownership.
- All copy must be honest: no invented awards, experience years, client counts, team size, office claims, or unverified results.

## 3. Target Audience & Services

**Primary audience:** business owners who are not necessarily tech-savvy. Communication must be clear, jargon-free, and benefit-focused.

| Segment | Examples |
| --- | --- |
| Food & Hospitality | Bakeries, cafés, restaurants, cloud kitchens |
| Retail & Fashion | Jewellery stores, clothing boutiques |
| Local services | Salons, clinics, coaching classes, event planners |
| Startups | Early-stage founders needing a digital presence |

**Services to present (six):**

1. Graphic design and promotional posters.
2. Social media creatives and campaign assets.
3. Short-form video editing and promotional reels.
4. Website design and development.
5. 3D web experiences and interactive landing pages.
6. Digital business solutions and catalogues.

Use clear, realistic service descriptions. Do not claim awards, years of experience, client results, or capabilities that have not been verified.

## 4. Visual Direction & Design System

**Color tokens (identical across all earlier briefs — keep exactly):**

| Role | Name | Hex | Usage |
| --- | --- | --- | --- |
| Main dark | Midnight Black | `#101014` | Hero, nav, footer backgrounds |
| Light surface | Ivory White | `#F4F1EA` | Content sections, cards |
| Accent 1 | Electric Violet | `#A78BFA` | Primary CTAs, highlights |
| Accent 2 | Mint | `#55D6BE` | Secondary accents, hover states |

**Design principles:**

- Hybrid Premium: dark cinematic sections alternating with warm light content sections.
- Mobile-first; content must be readable without motion or 3D.
- Spacing scale on a 4px base; radius scale `sm: 4px`, `md: 8px`, `lg: 16px`, `xl: 24px`.
- Define shadow scales, animation duration/easing presets, and color variables for all palette roles in `src/styles/tokens.css` (or a Tailwind CSS config extension).
- Check current Tailwind CSS v4 official docs before configuring — do not assume old setup instructions still apply.

## 5. Technology Stack

| Library / Tool | Purpose | Notes |
| --- | --- | --- |
| React + Vite | UI framework + build tool | Latest stable versions |
| TypeScript | Type safety | Where practical; strict mode preferred |
| Tailwind CSS | Utility-first styling | Extend config for brand tokens; verify v4 setup docs |
| Three.js + @react-three/fiber + @react-three/drei | 3D hero scene | Hero only; always provide a WebGL fallback |
| GSAP + ScrollTrigger | Scroll animations | Use `gsap.context()` for cleanup |
| Motion for React (formerly Framer Motion) | UI micro-interactions | Buttons, menu, modals |
| Lenis | Smooth scrolling | Optional; disable if it harms a11y or perf; sync with ScrollTrigger |
| Lucide React | Icon set | Lightweight, consistent |

**Division of responsibility (important):**

- **Three.js / R3F:** hero 3D centerpiece only — low-poly geometry, limited draw calls, lazy-loaded so First Contentful Paint is never blocked.
- **GSAP + ScrollTrigger:** section reveals, staggered card entrances, parallax, the 5-step Process timeline.
- **Motion for React:** button feedback, mobile menu drawer, hover/focus states, modal transitions.

Use compatible, currently maintained package versions. Check official documentation before installing or configuring libraries.

**Folder structure:**

```
src/
  components/
    ui/           # Buttons, cards, inputs (reusable atoms)
    sections/     # Hero, Services, Portfolio, About, etc.
    layout/       # Navbar, Footer
  hooks/          # Custom React hooks
  config/
    site.ts       # Brand, tagline, contacts, services  ← single source of truth
    projects.ts   # Portfolio data
  styles/
    tokens.css    # Design tokens
    globals.css
  lib/
    three/        # 3D scene components
    animations/   # GSAP timelines
  pages/          # If using routing
```

> **Rule:** never put the entire website in one large component. Each section is its own component with its own file.

## 6. Website Structure & Sections

| Section | Key elements | Priority |
| --- | --- | --- |
| Navigation | Wordmark, links (Home, Services, Work, About, Process, Contact), mobile nav, clear contact CTA, accessible keyboard/focus states | P0 |
| Hero | Headline, 2 CTAs, 3D centerpiece, entrance animations | P0 |
| Services | 6 service cards with icons, descriptions, hover/focus states | P0 |
| Portfolio | 6 demo concepts, clearly labelled, filterable | P0 |
| About | Genuine studio intro, no invented credentials | P1 |
| Process | 5-step (Discover → Plan → Design → Develop → Deliver), scroll timeline | P1 |
| Pricing | Illustrative prices or "Request a Quote" CTA | P2 |
| Contact | WhatsApp CTA, email CTA, inquiry form | P0 |
| Footer | Wordmark, nav links, verified social links, dynamic copyright year (`new Date().getFullYear()`) | P1 |

**Hero headline (suggested):**

> *We Create Digital Experiences That Move Businesses Forward.*

**CTAs:** "Explore Our Work" (primary) + "Let's Talk" (secondary).

**Six portfolio demo concepts:**

1. Bakery promotional campaign
2. Café social media campaign
3. Restaurant digital menu
4. Jewellery advertising creative
5. Promotional reel / video-editing concept
6. Modern business landing page

> ⚠️ All portfolio items must be labelled **Sample Concept**, **Demo Project**, or **Concept Work**. Never imply a sample was paid client work. Project data lives in `src/config/projects.ts`.

**About:** concise, genuine, editable. Do not invent team size, office, history, or credentials.

**Process (five steps, client-friendly language):** Discover → Plan → Design → Develop → Deliver.

**Pricing:** not yet confirmed. If shown, label as **illustrative starting prices**, never fixed quotes, and always offer a **Request a Quote** CTA. Draft prices (owner must confirm before publishing):

| Service | Draft starting price |
| --- | --- |
| Single poster | ₹199 |
| 5 social posts | ₹699 |
| 1 promotional reel | ₹399 |
| 5 edited reels | ₹1,499 |
| Basic landing page | ₹1,999+ |

**Contact:** WhatsApp CTA, email CTA, simple inquiry form, optional social links. Use clearly marked placeholders until the owner supplies real details (`[Your Phone Number]`, `[your@email.com]`, `[WhatsApp Link]`). If no real form handler is configured, label the form **Demo Form** or link directly to WhatsApp/email. Never invent a phone number, email, or handle.

## 7. Motion, 3D & Accessibility

**3D rules:**

- Always provide a non-WebGL static fallback image/SVG for the hero.
- Respect `prefers-reduced-motion` — disable or reduce all animations.
- Never let 3D or animation block first contentful paint.
- Lazy-load the 3D canvas; show a lightweight hero first.
- Optimize 3D geometry, textures, and draw calls; verify FPS on mid-range devices.

**Accessibility requirements (WCAG 2.1 AA):**

- Semantic HTML (`<nav>`, `<main>`, `<section>`, `<article>`).
- All interactive elements keyboard-navigable with visible focus indicators.
- Minimum AA color contrast for all text — including on `#101014` and `#F4F1EA`.
- `aria-label` on icon-only buttons; `alt` text on meaningful images.
- Form fields with proper `<label>` associations.
- Skip-to-main-content link for keyboard users.
- No information conveyed by color alone.
- Touch targets ≥ 44×44px on mobile.
- No horizontal overflow at any viewport.
- Lenis smooth scroll must not break native keyboard scrolling.

**Animation pattern (always gate on reduced motion):**

```js
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReduced) {
  gsap.from('.hero-title', { opacity: 0, y: 40, duration: 1 });
}
```

## 8. Performance Standards

**Targets:**

| Metric | Target |
| --- | --- |
| Lighthouse Performance (mobile) | ≥ 85 |
| First Contentful Paint | < 1.5s |
| Largest Contentful Paint | < 2.5s |
| Total Blocking Time | < 200ms |
| Cumulative Layout Shift | < 0.1 |

**Rules:**

- Lazy-load the Three.js canvas and all below-the-fold heavy sections (`React.lazy` + `Suspense`).
- Code-split heavy libraries (Three.js, GSAP) with dynamic `import()`.
- Images: WebP, `srcset` responsive sizes, compressed.
- Avoid unnecessary React re-renders (`memo`, `useCallback` where needed).
- Never block initial paint with heavy 3D or animation bundles.
- Test on a mid-range Android phone, not just the development laptop (owner's machine: Windows 11, 16 GB RAM — verify exact CPU/GPU locally; live site must run smoothly on mid-range Android phones and standard laptops).

**SEO & sharing:** proper `<title>`, meta description, semantic headings (`H1`–`H3`), favicon, OpenGraph social preview tags.

## 9. Content Guidelines & Honesty Policy

This section governs every word on the NEXORA website.

**Never claim:**

- Awards or recognition not received.
- Years of experience not completed.
- Number of clients or projects not done.
- Client names, logos, or testimonials that are fictional.
- Business outcomes never achieved.
- A team size or office location that does not exist.
- Prices as fixed quotes before the owner confirms them.

**Portfolio honesty:** every demo/sample project labelled **Sample Concept / Demo Project / Concept Work**. Use original graphics or properly licensed assets only — no hotlinked or copyrighted brand artwork.

**Copy tone:** confident, not boastful; benefit-focused (what the client gains); simple and jargon-free (a local business owner must understand every sentence); warm and approachable with a modern edge.

**Final quality standard:** NEXORA must feel premium, memorable, and credible — visually impressive AND usable, responsive, accessible, maintainable, and fast. Never sacrifice usability or performance for visual effects.

## 10. AI Coding Agent Workflow & Guardrails

**Environment:** Google Antigravity IDE is the primary coding environment. The owner also has the Antigravity App and OpenCode available; do not assume they are the same product or that one must be uninstalled.

**Safety & approval rules:**

- Ask before destructive file operations or installing major dependencies.
- Explain terminal commands / package installations before running them.
- Never request or expose passwords, API keys, or OTPs.
- Never spend money, publish live content, or send external messages without approval.
- Never fabricate test results, screenshots, or browser checks.
- If browser access is unavailable, say so and give a clear manual testing step.
- Keep the owner informed with concise summaries of completed work and remaining issues.

**Mandatory incremental build sequence — do NOT generate the entire website in one giant code dump.** Pause for review at key milestones:

1. **Workspace audit:** inspect directory, Node.js, and npm versions.
2. **Architecture proposal:** present folder structure and exact dependency versions — wait for owner approval.
3. **Foundation setup:** initialize React + Vite + Tailwind; configure design tokens (`#101014`, `#F4F1EA`, `#A78BFA`, `#55D6BE`) and `src/config/site.ts`.
4. **Core shell:** accessible Navbar, Hero layout (static fallback first), Footer.
5. **3D centerpiece:** lazy-loaded R3F hero visual + WebGL/reduced-motion fallbacks; verify FPS.
6. **Content sections:** Services, Sample Portfolio (concept badges), About, Process, draft Pricing/Quote CTA, Contact.
7. **Motion polish:** GSAP ScrollTrigger + Motion UI transitions; verify zero scroll glitches.
8. **QA & browser verification:** run dev server, test desktop + mobile viewports, fix console errors, review screenshots (or provide manual steps if no browser tool).
9. **GitHub & Netlify preview:** push, connect Netlify, share preview link for final approval.

**Browser/screenshot review loop** (where the IDE supports it): start dev server → open local site → inspect desktop and mobile viewports → capture screenshots of key sections → review spacing, alignment, typography, contrast, responsiveness → fix and repeat.

## 11. Deployment (GitHub + Netlify)

1. Create a Git repository for the project.
2. Keep source code on GitHub.
3. Connect the repository to Netlify.
4. Build command: `npm run build`; publish directory: `dist` (unless configuration differs).
5. Deploy a preview; test on mobile and desktop.
6. Publish only after owner approval.

Free tiers only. Free-tier limits and terms can change. Do not purchase a custom domain or paid service without explicit approval.

**Environment variables** — store contact details and form endpoints in Netlify's dashboard, not hardcoded in source:

```
VITE_CONTACT_EMAIL=your@email.com
VITE_WHATSAPP_NUMBER=91XXXXXXXXXX
VITE_FORM_ENDPOINT=https://formspree.io/f/xxxx
```

## 12. Pre-Launch Owner Sign-Off Checklist

- [ ] Final brand wording and wordmark approved
- [ ] Real WhatsApp number, email, and social handles added to `src/config/site.ts`
- [ ] Service descriptions approved by owner
- [ ] Pricing decision made (illustrative prices published or Quote CTA only)
- [ ] All portfolio items verified as honestly labelled *Sample Concept*
- [ ] Rights confirmed for all images, fonts, 3D models, and other assets
- [ ] Domain and trademark availability checked
- [ ] Contact form connected to a real handler (Formspree, Netlify Forms, or direct email/WhatsApp link)
- [ ] Tested on mobile (iOS + Android) and desktop
- [ ] No broken links or console errors
- [ ] Lighthouse audit run: performance, accessibility, best practices
- [ ] `prefers-reduced-motion` behavior verified
- [ ] WebGL fallback tested on a device without GPU support
- [ ] Live Netlify preview approved by owner

## 13. First Instruction to the Coding Agent

**Do not generate the entire website in one giant code dump.**

Start by:

1. Inspecting the current workspace and installed tools.
2. Checking Node.js and npm versions.
3. Presenting the proposed project architecture.
4. Listing the dependencies and explaining their purpose.
5. Creating the React + Vite foundation **only after the owner approves the plan**.

Then implement incrementally, previewing and testing each major stage.

---

**Final quality goal:** NEXORA should feel like a premium, futuristic digital studio with a memorable cinematic hero, refined light sections, purposeful 3D visuals, smooth scroll animations, and a credible portfolio — usable, responsive, accessible, maintainable, and fast.
