# NEXORA — Improved Project Brief

Dec 7, 2026 · @Hy

## 1. Project Overview & Brand

NEXORA is a premium digital agency website for a creative studio offering design, development, and digital marketing services — primarily targeting small and medium businesses in Latur, Maharashtra, with broader reach across India and international markets.

**Brand Identity**

| Attribute | Value |
| --- | --- |
| Name | NEXORA |
| Descriptor | Digital Studio |
| Tagline | Design. Develop. Deliver. |
| Visual Direction | Hybrid Premium — futuristic tech + luxury minimalism |
| Primary IDE | Google Antigravity IDE |
| Deployment | Netlify via GitHub |
| Budget | Free tools only; no paid services without explicit approval |

> ⚠️ **Legal Note:** Domain, social-handle, and trademark availability must be verified before commercial launch. The name NEXORA has not been legally cleared.

**Key Improvements Added**

- Brand name and descriptor should live in `src/config/brand.ts` — one place to update.
- Typographic wordmark only initially; no trademark claim.
- All copy must be honest: no invented awards, experience years, or unverified claims.

## 2. Target Audience & Services

**Primary Audience**

Business owners who are not necessarily tech-savvy. Communication must be clear, jargon-free, and benefit-focused.

| Segment | Examples |
| --- | --- |
| Food & Hospitality | Bakeries, cafés, restaurants, cloud kitchens |
| Retail & Fashion | Jewellery stores, clothing boutiques |
| Local Services | Salons, clinics, coaching classes, event planners |
| Startups | Early-stage founders needing a digital presence |
| Regional | Latur, Maharashtra-based businesses (primary) |
| Broader | Pan-India and international SMBs |

**Services Offered**

1. Graphic design and promotional posters
2. Social media creatives and campaign assets
3. Short-form video editing and promotional reels
4. Website design and development
5. 3D web experiences and interactive landing pages
6. Digital business solutions and catalogues

> **Improvement:** Each service card on the site should include a one-line benefit statement aimed at the business owner — not just a feature description. Example: Instead of *"Short-form video editing"*, write *"Reels that stop the scroll and bring customers to your door."*

## 3. Visual Direction & Design System

Hybrid Premium: cinematic dark hero with clean, elegant light content sections.

**Color Palette**

| Role | Name | Hex | Usage |
| --- | --- | --- | --- |
| Main dark | Midnight Black | `#101014` | Hero, nav, footer backgrounds |
| Light surface | Ivory White | `#F4F1EA` | Content sections, cards |
| Accent 1 | Electric Violet | `#A78BFA` | Primary CTAs, highlights |
| Accent 2 | Mint | `#55D6BE` | Secondary accents, hover states |

**Typography Recommendations (Improvement Added)**

- **Display / Headlines:** Clash Display or Space Grotesk — modern, premium feel
- **Body:** Inter or DM Sans — readable at all sizes
- **Mono (optional):** JetBrains Mono — for code-style decorative details

All fonts available free via Google Fonts or Fontshare.

**Design Principles**

- Strong typographic hierarchy; spacious, intentional layouts
- Subtle gradients, restrained glow, tasteful glass (glassmorphism) effects
- Premium hover states, smooth transitions, consistent spacing tokens
- Avoid: excessive neon, generic AI-grid layouts, animation for its own sake
- Mobile-first; content readable without motion or 3D

**Design Tokens (Improvement Added)**

Create a `tokens.css` or Tailwind config extension with:

- Spacing scale (4px base)
- Border radius scale (`sm: 4px`, `md: 8px`, `lg: 16px`, `xl: 24px`)
- Shadow scale
- Animation duration and easing presets
- Color variables for all palette roles

## 4. Technology Stack

| Library / Tool | Purpose | Notes |
| --- | --- | --- |
| React + Vite | UI framework + build tool | Use latest stable versions |
| TypeScript | Type safety | Use where practical; strict mode preferred |
| Tailwind CSS | Utility-first styling | Extend config for brand tokens |
| Three.js + R3F + Drei | 3D hero scene | Always provide WebGL fallback |
| GSAP + ScrollTrigger | Scroll animations | Use `gsap.context()` for cleanup |
| Motion for React | UI micro-interactions | Formerly Framer Motion |
| Lenis | Smooth scrolling | Disable if it harms a11y or perf |
| Lucide React | Icon set | Lightweight, consistent |

**Folder Structure Recommendation (Improvement Added)**

```
src/
  components/
    ui/           # Buttons, cards, inputs (reusable atoms)
    sections/     # Hero, Services, Portfolio, About, etc.
    layout/       # Navbar, Footer
  hooks/          # Custom React hooks
  config/
    brand.ts      # Brand name, tagline, descriptor
    projects.ts   # Portfolio data
    services.ts   # Services data
  styles/
    tokens.css    # Design tokens
    globals.css
  lib/
    three/        # 3D scene components
    animations/   # GSAP timelines
  pages/          # If using routing
```

> **Rule:** Never put the entire website in one component. Each section is its own component with its own file.

## 5. Website Structure & Sections

| Section | Key Elements | Priority |
| --- | --- | --- |
| Navigation | Wordmark, links, mobile nav, CTA | P0 |
| Hero | Headline, 2 CTAs, 3D centerpiece, entrance animations | P0 |
| Services | 6 service cards with icons, descriptions, hover states | P0 |
| Portfolio | 6 demo concepts, clearly labelled, filterable | P0 |
| About | Genuine studio intro, no invented credentials | P1 |
| Process | 5-step (Discover → Deliver), scroll timeline | P1 |
| Pricing | Illustrative prices or "Request a Quote" CTA | P2 |
| Contact | WhatsApp CTA, email CTA, demo inquiry form | P0 |
| Footer | Wordmark, nav links, social links, dynamic copyright year | P1 |

**Hero Headline (Suggested)**

> *We Create Digital Experiences That Move Businesses Forward.*

**CTAs:** "Explore Our Work" (primary) + "Let's Talk" (secondary)

**Portfolio Demo Concepts**

1. Bakery promotional campaign
2. Café social media campaign
3. Restaurant digital menu
4. Jewellery advertising creative
5. Promotional reel / video-editing concept
6. Modern business landing page

> ⚠️ All portfolio items must be labelled **Sample Concept** or **Demo Project**. Never claim they are paid client work. Project data lives in `src/config/projects.ts` for easy updates.

**Pricing Section (Improvement Added)**

If shown, label clearly as *illustrative starting prices* and add a **Request a Quote** CTA alongside. Draft prices (not final):

| Service | Draft Starting Price |
| --- | --- |
| Single poster | ₹199 |
| 5 social posts | ₹699 |
| 1 promotional reel | ₹399 |
| 5 edited reels | ₹1,499 |
| Basic landing page | ₹1,999+ |

Owner must confirm before publishing any price.

## 6. Motion, 3D & Accessibility

**Motion Guidelines**

| Tool | Use For |
| --- | --- |
| GSAP + ScrollTrigger | Text reveals, staggered section entrances, parallax, timeline animations |
| Motion for React | Button feedback, mobile menu, hover/focus states, modal transitions |
| Three.js / R3F | Hero 3D centerpiece, floating objects, pointer-responsive depth |

**3D Rules**

- Always provide a non-WebGL static fallback image/SVG for the hero.
- Respect `prefers-reduced-motion` — disable or reduce all animations.
- Never let 3D or animation block the first contentful paint.
- Lazy-load the 3D canvas; show a lightweight hero first.

**Accessibility Requirements (Improvement — Expanded)**

- Semantic HTML throughout (`<nav>`, `<main>`, `<section>`, `<article>`, etc.)
- All interactive elements keyboard-navigable with visible focus indicators
- Color contrast: minimum AA (WCAG 2.1) for all text
- `aria-label` on icon-only buttons and links
- `alt` text on all meaningful images
- Form fields with proper `<label>` associations
- Skip-to-main-content link for keyboard users
- No information conveyed by color alone
- Touch targets: minimum 44×44px on mobile
- Lenis smooth scroll must not break native keyboard scrolling

**Animation Code Pattern**

```js
// Always check reduced motion before animating
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReduced) {
  gsap.from('.hero-title', { opacity: 0, y: 40, duration: 1 });
}
```

## 7. Performance & Development Workflow

**Performance Targets (Improvement Added)**

| Metric | Target |
| --- | --- |
| Lighthouse Performance | ≥ 85 (mobile) |
| First Contentful Paint | < 1.5s |
| Largest Contentful Paint | < 2.5s |
| Total Blocking Time | < 200ms |
| Cumulative Layout Shift | < 0.1 |

**Performance Rules**

- Lazy-load Three.js canvas and all non-hero sections
- Compress images: WebP format, `srcset` for responsive sizes
- Code-split heavy libraries (Three.js, GSAP) with dynamic `import()`
- Avoid unnecessary React re-renders (memo, useCallback where needed)
- Do not block initial paint with heavy 3D or animation bundles
- Test on a mid-range Android phone, not just the development laptop

**AI Agent Development Workflow**

Work in small, reviewable stages — never generate the entire website at once.

1. Inspect workspace, verify Node.js and npm versions
2. Present proposed architecture — wait for owner approval
3. Initialize React + Vite project
4. Install and configure dependencies (check official docs first)
5. Build design system and global styles
6. Build navigation and hero (static first, then 3D)
7. Optimize 3D centerpiece separately
8. Build services and portfolio sections
9. Build remaining sections (About, Process, Pricing, Contact, Footer)
10. Add motion, responsive behavior, and accessibility polish
11. Run dev server, capture browser screenshots, review
12. Fix all console errors, layout issues, and broken links
13. Prepare and deploy

**Agent Rules**

- Ask before any destructive file operation
- Explain package installations before running them
- Never expose or request API keys, passwords, or OTPs
- Never invent successful test results
- If browser access is unavailable, say so and give a manual testing step

## 8. Deployment & Launch Checklist

**GitHub + Netlify Workflow**

1. Create Git repository for the project
2. Push source code to GitHub
3. Connect repository to Netlify
4. Set build command: `npm run build` and publish directory: `dist`
5. Deploy preview — test on mobile and desktop
6. Owner approves → publish live

Use free tiers only. Do not purchase a custom domain or paid plan without explicit approval.

**Pre-Launch Checklist**

- [ ] Final brand wording and wordmark confirmed
- [ ] Real contact number, email, and WhatsApp link supplied
- [ ] Service descriptions approved by owner
- [ ] Pricing decision made (publish draft prices or use Quote CTA only)
- [ ] Rights confirmed for all images, fonts, 3D models, and other assets
- [ ] Domain and trademark availability checked
- [ ] All portfolio items labelled as Sample Concept / Demo Project
- [ ] Contact form connected to real handler (Formspree, Netlify Forms, or email link)
- [ ] Website tested on mobile (iOS + Android) and desktop
- [ ] No broken links or console errors
- [ ] Lighthouse audit run: performance, accessibility, best practices
- [ ] `prefers-reduced-motion` behavior verified
- [ ] WebGL fallback tested on a device without GPU support
- [ ] Owner has reviewed and approved the live version

**Improvement Added — Environment Variables**

Store contact details and form endpoints as environment variables in Netlify's dashboard, not hardcoded in source code:

```
VITE_CONTACT_EMAIL=your@email.com
VITE_WHATSAPP_NUMBER=91XXXXXXXXXX
VITE_FORM_ENDPOINT=https://formspree.io/f/xxxx
```

## 9. Content Guidelines & Honesty Policy

This section governs every word that appears on the NEXORA website.

**What You Must Never Claim (Improvement — Explicit List)**

- Awards or recognition not received
- Years of experience not completed
- Number of clients or projects not done
- Client names, logos, or testimonials that are fictional
- Business outcomes (revenue, growth) for clients that were never achieved
- A team size or office location that does not exist
- Prices as fixed quotes before the owner confirms them

**Portfolio Honesty Rules**

- Every demo/sample project must be labelled: **Sample Concept**, **Demo Project**, or **Concept Work**
- Never imply a sample was paid client work
- Use original graphics or properly licensed assets only — no hotlinked or copyrighted images

**Contact Information**

- Use clearly marked placeholders until real contact info is supplied:
  - `[Your Phone Number]`
  - `[your@email.com]`
  - `[WhatsApp Link]`
- If a contact form is shown before a real handler is configured, label it **Demo Form** or link directly to WhatsApp/email instead.

**Copy Tone (Improvement Added)**

- Confident, not boastful
- Benefit-focused: speak to what the client gains, not just what NEXORA does
- Simple and jargon-free: a local business owner should understand every sentence
- Warm and approachable, with a modern edge

**Final Quality Standard**

NEXORA must feel premium, memorable, and credible — visually impressive AND usable, responsive, accessible, maintainable, and fast. Never sacrifice usability or performance for visual effects.
