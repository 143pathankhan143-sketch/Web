# NEXORA — Complete Website Project Brief (v2.0)

**Project Type:** Premium Digital Agency Portfolio Website  
**Brand Name:** NEXORA  
**Brand Descriptor:** Digital Studio  
**Tagline:** Design. Develop. Deliver.  
**Visual Direction:** Hybrid Premium — Futuristic technology paired with luxury minimalism  
**Primary Development Environment:** Google Antigravity IDE  
**Preferred Deployment:** Netlify (connected via GitHub)  
**Budget Policy:** Use free tools and free hosting tiers initially. Do not purchase domains, subscriptions, or paid services without explicit owner approval.

---

## 1. Project Vision & Positioning

Build **NEXORA** as a modern, trustworthy, high-craft digital studio website—never a generic template or a cluttered, over-animated showcase.

- **First Impression:** Cinematic, memorable, and confident.
- **Core Demonstration:** Strong visual design, clean frontend engineering, purposeful motion, and lightweight 3D interaction—while staying fast and usable on everyday mobile devices.
- **Geographic Reach:** Built to resonate with local business owners in **Latur, Maharashtra**, as well as clients across **India and international markets**.
- **Tone of Voice:** Clear, practical, and jargon-free so non-technical business owners immediately understand how NEXORA helps them grow.

---

## 2. Brand Identity & Honesty Guardrails

### Brand Configuration
- **Name:** NEXORA
- **Descriptor:** Digital Studio
- **Tagline:** Design. Develop. Deliver.
- Store brand name, descriptor, contact placeholders, and service data in a **single central config file** (`src/config/site.ts`) for effortless updates.
- Start with a **clean typographic wordmark**. Do not invent a registered logo, mark `™`/`®`, or claim trademark ownership.
- **Pre-Launch Legal Check:** Domain, social handles, and trademark availability are not yet cleared and must be verified before commercial launch.

### Core Honesty Rules (Strictly Enforced)
- Never claim unverified awards, years of experience, team size, physical office claims, or client metrics.
- Clearly label all initial portfolio pieces as **Sample Concept**, **Demo Project**, or **Concept Work**.
- Never fabricate client names, testimonials, or business outcomes.
- Use only properly licensed assets, original graphics, or verified placeholders—no hotlinked or copyrighted brand artwork.

---

## 3. Target Audience & User Journey

### Primary Audience
- Small and medium-sized businesses (SMBs).
- Bakeries, cafés, restaurants, and food brands.
- Jewellery and retail stores.
- Startups and local service providers (Latur, pan-India, and global).

### Conversion & Visitor Flow
1. **Hook (Hero):** Immediate clarity on what NEXORA builds + visual craft.
2. **Capabilities (Services):** Business-focused outcomes rather than technical jargon.
3. **Proof of Taste (Sample Work):** Honest concept showcases demonstrating aesthetic range.
4. **Trust (About & Process):** Transparent 5-step workflow reducing client hesitation.
5. **Action (Pricing / Quote & Contact):** Low-friction inquiry via WhatsApp, Email, or quote request.

---

## 4. Visual Direction: Hybrid Premium

Pair a **cinematic dark hero** with **clean, spacious ivory-light content sections**.

### Color System
| Role | Color Name | Hex | Usage Rule |
| :--- | :--- | :--- | :--- |
| **Primary Dark** | Midnight Black | `#101014` | Hero background, dark contrast sections, primary dark text |
| **Light Surface** | Ivory White | `#F4F1EA` | Main content backgrounds for warmth and high readability |
| **Primary Accent** | Electric Violet | `#A78BFA` | Primary CTAs, active highlights, subtle glows |
| **Secondary Accent** | Mint | `#55D6BE` | Secondary highlights, status badges, micro-interactions |

### Design Principles
- **Typography & Hierarchy:** Strong contrast, generous line-height, and clear visual rhythm.
- **Layout:** Intentional whitespace, clean grids, and controlled asymmetry.
- **Surface Craft:** Subtle gradients, restrained glassmorphism, and refined borders/shadows.
- **Discipline:** No visual clutter, no excessive neon, no generic "AI-template" cards, and no animation that slows down reading or navigation.

---

## 5. Website Structure & Section Requirements

### A. Navigation
- NEXORA typographic wordmark.
- Links: **Home, Services, Work, About, Process, Contact**.
- Smooth in-page anchor scrolling + responsive mobile drawer/menu.
- Prominent **Let's Talk** CTA button.
- Full keyboard accessibility and visible focus rings.

### B. Hero Section (Dark Theme — `#101014`)
- **Suggested Headline:**  
  > We Create Digital Experiences That Move Businesses Forward.
- **Supporting Copy:** Concise 1–2 line summary explaining that NEXORA crafts brand visuals, high-converting websites, and interactive digital experiences.
- **CTAs:** Primary (**Explore Our Work**) + Secondary (**Let's Talk**).
- **3D Centerpiece:** Distinctive, lightweight abstract 3D visual with subtle depth, lighting, and pointer parallax.
- **Fallback:** Clean static/CSS visual fallback when WebGL is unavailable or `prefers-reduced-motion` is active.

### C. Services Section (Light Theme — `#F4F1EA`)
Present these 6 services using a clean editorial/card grid with short, outcome-focused descriptions and a subtle inquiry CTA:
1. **Graphic Design & Promotional Posters** — Print and digital visuals built to grab customer attention.
2. **Social Media Creatives & Campaign Assets** — Cohesive posts, stories, and ad creatives for brand consistency.
3. **Short-Form Video Editing & Promotional Reels** — Crisp, engaging edits tailored for Instagram Reels and Shorts.
4. **Website Design & Development** — Fast, mobile-first websites designed to turn visitors into customers.
5. **3D Web Experiences & Interactive Landing Pages** — Memorable interactive showcases for standout launches.
6. **Digital Business Solutions & Catalogues** — Digital menus, product catalogues, and practical web tools for daily business needs.

### D. Selected Work / Portfolio
Showcase 6 initial **Sample Concepts** with category filters or clean detail previews:
1. **Bakery Promotional Campaign** *(Sample Concept)*
2. **Café Social Media Campaign** *(Sample Concept)*
3. **Restaurant Digital Menu** *(Sample Concept)*
4. **Jewellery Advertising Creative** *(Sample Concept)*
5. **Promotional Reel / Video-Editing Concept** *(Sample Concept)*
6. **Modern Business Landing Page** *(Sample Concept)*

- Include a visible badge (**Concept Work** / **Sample Concept**) on every item and a brief disclaimer note in the section.
- Data-driven structure so real client projects can replace sample items easily later.

### E. About Section
- Concise, authentic introduction to NEXORA as a multidisciplinary digital studio bridging visual design, modern web engineering, and practical business growth.
- Editable copy block; zero fabricated backstory.

### F. Process Section
5-step transparent workflow with subtle scroll-reveal progression:
1. **Discover** — Understand your business, audience, and goals.
2. **Plan** — Define structure, content, timeline, and deliverables.
3. **Design** — Craft visual direction, layouts, and interactive prototypes.
4. **Develop** — Build a fast, responsive, accessible final product.
5. **Deliver** — Launch, test across devices, and hand over smoothly.

### G. Pricing / Engagement Guidance
- Keep pricing **flexible and unconfirmed** until owner sign-off.
- Either feature a clean **"Request a Custom Quote"** block or display **Illustrative Starting Rates** clearly marked as *Draft / Indicative Only*:
  - Single Promotional Poster: `₹199` *(Indicative)*
  - Pack of 5 Social Media Posts: `₹699` *(Indicative)*
  - Single Promotional Reel Edit: `₹399` *(Indicative)*
  - Pack of 5 Edited Reels: `₹1,499` *(Indicative)*
  - Basic Business Landing Page: `₹1,999+` *(Indicative)*
- Include a button that pre-selects the service in the Contact section.

### H. Contact Section
- **WhatsApp CTA** (configured via central config placeholder, e.g., pre-filled inquiry text).
- **Direct Email CTA** (placeholder until owner provides official email).
- **Inquiry Form:** Include Name, Business/Brand Name, Service Needed (dropdown), and Message. Clearly mark as **Demo Form** until connected to Netlify Forms or a verified backend.
- **Social Links:** Render only verified links from config (hide or mark placeholders cleanly).

### I. Footer
- NEXORA Digital Studio wordmark + short brand line.
- Quick navigation & service links.
- Verified contact/social links only.
- Dynamic copyright year (`new Date().getFullYear()`).

---

## 6. Tech Stack, Motion & Performance Standards

### Recommended Stack
- **Core:** React + Vite + TypeScript (where practical)
- **Styling:** Tailwind CSS (check current v4/latest official setup docs before configuring)
- **3D:** Three.js + `@react-three/fiber` + `@react-three/drei`
- **Motion:** GSAP (`ScrollTrigger`) + `motion` (Motion for React) + `lucide-react`
- **Smooth Scroll:** Lenis *(optional—use only if synced properly with GSAP ScrollTrigger and disabled when `prefers-reduced-motion` is enabled)*

### Motion & 3D Division of Responsibility
- **Three.js / R3F:** Hero 3D centerpiece only (keep geometry low-poly, limit draw calls, lazy-load the Canvas so First Contentful Paint is never blocked).
- **GSAP + ScrollTrigger:** Section reveals, staggered card entrances, and the 5-step Process timeline.
- **Motion for React:** Micro-interactions, button feedback, mobile menu drawer, and project preview modals.

### Performance, SEO & Accessibility Checklist
- **Device Baseline:** Owner develops on Windows 11 (16 GB RAM; verify exact CPU/GPU locally), but the live site must run smoothly on mid-range Android phones and standard laptops.
- **Code Splitting:** Lazy-load the 3D scene and below-the-fold heavy sections (`React.lazy` + `Suspense`).
- **Accessibility:** Semantic HTML5, `alt` text, keyboard navigation, WCAG-compliant contrast on both `#101014` and `#F4F1EA`, no horizontal overflow, and full `prefers-reduced-motion` support.
- **SEO & Sharing:** Proper `<title>`, meta description, semantic headings (`H1`–`H3`), favicon, and OpenGraph social preview tags.

---

## 7. AI Coding Agent Workflow & Guardrails

### Environment & Behavior Rules
- **Primary IDE:** Google Antigravity IDE (do not confuse with standalone Antigravity App or OpenCode, and do not suggest uninstalling either).
- **Safety & Approval:**
  - Ask before destructive file operations or installing major dependencies.
  - Explain terminal commands before running them.
  - Never request or expose passwords, API keys, or OTPs.
  - Never spend money, publish live content, or send external messages without approval.
  - Never fabricate test results, screenshots, or browser checks.

### Incremental Build Sequence (Mandatory)
**Do NOT generate the entire website in a single giant code dump.** Follow these stages and pause for review at key milestones:

1. **Workspace Audit:** Inspect existing directory, Node.js, and npm versions.
2. **Architecture Proposal:** Present folder structure (`src/components`, `src/config`, `src/sections`, `src/data`, `src/canvas`) and exact dependency versions for owner approval.
3. **Foundation Setup:** Initialize React + Vite + Tailwind CSS and configure design tokens (`#101014`, `#F4F1EA`, `#A78BFA`, `#55D6BE`) + `src/config/site.ts`.
4. **Core Shell:** Build accessible Navbar, Hero layout (with static fallback first), and Footer.
5. **3D Centerpiece:** Add lazy-loaded R3F Hero visual + WebGL/reduced-motion fallbacks and verify FPS.
6. **Content Sections:** Build Services, Sample Portfolio (with concept badges), About, Process, Draft Pricing/Quote CTA, and Contact.
7. **Motion Polish:** Add GSAP ScrollTrigger and Motion UI transitions; verify zero scroll glitches.
8. **QA & Browser Verification:** Run local dev server, test desktop + mobile viewports, fix console errors, and review screenshots (if browser tool is supported; otherwise provide clear manual testing steps).
9. **GitHub & Netlify Preview:** Push to GitHub, connect Netlify (`npm run build` → `dist`), and share preview link for final approval.

---

## 8. Pre-Launch Owner Sign-Off Checklist

- [ ] Final wordmark/logo and brand copy approved
- [ ] Real WhatsApp number, email, and social handles added to `src/config/site.ts`
- [ ] Draft pricing decision finalized (show indicative rates vs. "Request a Quote" only)
- [ ] All portfolio items verified as honestly labeled *Sample Concept*
- [ ] Image/asset licensing confirmed
- [ ] Domain & trademark availability checked
- [ ] Mobile + desktop responsiveness, accessibility, and Lighthouse performance verified
- [ ] Live Netlify preview approved by owner
