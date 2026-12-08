# NEXORA --- Complete Website Project Brief

**Project type:** Premium digital agency portfolio website\
**Brand name:** NEXORA\
**Brand descriptor:** Digital Studio\
**Tagline:** Design. Develop. Deliver.\
**Visual direction:** Hybrid Premium --- futuristic technology combined
with luxury minimalism\
**Primary development environment:** Google Antigravity IDE\
**Preferred deployment:** Netlify, connected to GitHub\
**Budget approach:** Start with free tools and free hosting tiers; do
not purchase subscriptions, domains, or paid services without approval.

------------------------------------------------------------------------

## 1. Project vision

Build NEXORA as a polished, modern digital agency website that presents
the business as a capable creative and technology studio---not as a
generic template or an ordinary design shop.

The first impression should feel premium and memorable. The website
should demonstrate design ability, frontend development, motion design,
and selected 3D experiences while remaining easy to navigate and fast
enough for everyday devices.

The site must be suitable for sharing with local businesses in Latur,
Maharashtra, as well as potential clients elsewhere in India and
internationally.

## 2. Brand and services

### Brand identity

-   **Name:** NEXORA
-   **Descriptor:** Digital Studio
-   **Tagline:** Design. Develop. Deliver.
-   Keep the brand name and descriptor editable in one central
    configuration file.
-   Create a clean typographic wordmark initially. Do not invent a
    registered logo or claim trademark ownership.
-   Before commercial launch, check domain, social-handle, and trademark
    availability. The name has not yet been legally cleared.

### Services to present

1.  Graphic design and promotional posters.
2.  Social media creatives and campaign assets.
3.  Short-form video editing and promotional reels.
4.  Website design and development.
5.  3D web experiences and interactive landing pages.
6.  Digital business solutions and catalogues.

Use clear, realistic service descriptions. Do not claim awards, years of
experience, client results, or capabilities that have not been verified.

## 3. Target audience

-   Small and medium-sized businesses.
-   Bakeries, cafés, restaurants, and food businesses.
-   Jewellery and retail businesses.
-   Startups and local service providers.
-   Clients in India and international markets.

The website should communicate clearly to a business owner who may not
be technically experienced.

## 4. Visual direction: Hybrid Premium

Combine a cinematic dark hero section with clean, elegant light
sections.

### Suggested palette

  Role            Color             Hex
  --------------- ----------------- -----------
  Main dark       Midnight Black    `#101014`
  Light surface   Ivory White       `#F4F1EA`
  Accent 1        Electric Violet   `#A78BFA`
  Accent 2        Mint              `#55D6BE`

Use the palette consistently. Accent colors should highlight important
actions and details rather than appear everywhere.

### Design principles

-   Strong, readable typography and clear hierarchy.
-   Spacious layouts and intentional whitespace.
-   Carefully composed grids and asymmetrical layouts where appropriate.
-   Subtle gradients, restrained glow, and tasteful glass effects.
-   Premium buttons, cards, transitions, and hover states.
-   Consistent spacing, radii, shadows, and motion timing.
-   Avoid visual clutter, excessive neon, generic AI-looking layouts,
    and animation for animation's sake.
-   Keep content readable and navigation obvious.

## 5. Technology preferences

Preferred stack:

-   React
-   Vite
-   Tailwind CSS
-   TypeScript where practical
-   Three.js
-   React Three Fiber
-   Drei
-   GSAP and ScrollTrigger
-   Motion for React for UI interactions
-   Lenis for smooth scrolling, if it does not harm accessibility or
    performance
-   Lucide React for icons

Use compatible, currently maintained package versions. Check official
documentation before installing or configuring libraries. Do not assume
old Tailwind, Motion, or GSAP setup instructions still apply.

Use reusable React components and a maintainable folder structure. Avoid
putting the entire website in one large component.

## 6. Website structure and required sections

### A. Navigation

-   NEXORA wordmark.
-   Links: Home, Services, Work, About, Process, Contact.
-   Responsive mobile navigation.
-   Smooth in-page navigation.
-   Clear contact CTA.
-   Accessible keyboard and focus states.

### B. Hero section

Create a cinematic first impression.

Suggested headline:

> We Create Digital Experiences That Move Businesses Forward.

Supporting copy should briefly explain that NEXORA creates digital
design, websites, and engaging brand experiences.

Required elements:

-   Prominent headline and supporting text.
-   Primary CTA: **Explore Our Work**.
-   Secondary CTA: **Let's Talk**.
-   A distinctive 3D visual or abstract animated centerpiece.
-   Subtle floating forms, depth, lighting, and restrained particles.
-   Optional mouse-responsive parallax that does not interfere with
    usability.
-   Smooth text and visual entrance animations.
-   Responsive layout and a static fallback for devices without WebGL.

Do not use a heavy 3D scene if it makes the first screen slow or
difficult to use.

### C. Services

Show the six services in Section 2 using a consistent, premium card or
editorial layout.

Each service should have:

-   A clear title.
-   A short, useful description.
-   A restrained icon or visual.
-   Thoughtful hover/focus interaction.
-   A relevant CTA or link where appropriate.

### D. Selected work / portfolio

Create a visually strong project gallery with these initial **demo
concepts**:

1.  Bakery promotional campaign.
2.  Café social media campaign.
3.  Restaurant digital menu.
4.  Jewellery advertising creative.
5.  Promotional reel / video-editing concept.
6.  Modern business landing page.

Important honesty requirements:

-   These are sample concepts until real client work exists.
-   Clearly label them as **Sample Concept**, **Demo Project**, or
    **Concept Work**.
-   Never invent client names, testimonials, business outcomes, or imply
    that fictional projects were paid client work.
-   Make project titles, images, descriptions, and categories easy to
    update.
-   Use real, properly licensed assets or original graphics. Do not
    hotlink random images or use copyrighted brand artwork without
    permission.

### E. About

Introduce NEXORA as a creative digital studio combining design,
technology, and practical business needs.

Keep the copy concise, genuine, and editable. Do not invent a team size,
office, history, or credentials.

### F. Process

Present a clear five-step process:

1.  Discover
2.  Plan
3.  Design
4.  Develop
5.  Deliver

Use a subtle scroll reveal or timeline. Explain each step in simple
client-friendly language.

### G. Pricing

Pricing is not yet confirmed. If a pricing section is included, use
clearly editable example starting prices and label them as
**illustrative starting prices**, not fixed quotes.

Previously discussed draft prices (not final commitments):

-   Single poster: ₹199
-   Five social posts: ₹699
-   One promotional reel: ₹399
-   Five edited reels: ₹1,499
-   Basic landing page: ₹1,999+

Do not publish these amounts as final until the owner confirms them.
Prefer a "Request a Quote" CTA for custom work.

### H. Contact

Include:

-   WhatsApp contact CTA.
-   Email contact CTA.
-   Simple inquiry form design.
-   Optional social profile links.

Use clearly marked placeholders until the owner supplies the real
contact information. Do not invent a phone number, email address,
WhatsApp link, or social handle.

If a form is shown, make it functional only when a real form-handling
service or backend is configured. Otherwise label it as a demo or
provide a working email/WhatsApp contact link.

### I. Footer

Include:

-   NEXORA Digital Studio wordmark.
-   Short brand line.
-   Navigation links.
-   Service links.
-   Verified social/contact links only.
-   Copyright year generated dynamically or updated at launch.

## 7. Motion and 3D requirements

### GSAP / ScrollTrigger

Use for purposeful effects such as:

-   Text reveals.
-   Staggered section entrances.
-   Scroll-triggered image or card reveals.
-   Controlled parallax.
-   Timeline or process animations.
-   Carefully designed transitions between sections.

### Motion for React

Use for:

-   Button feedback.
-   Navigation and mobile menu transitions.
-   Hover/focus interactions.
-   Small UI transitions.
-   Modal or project-detail transitions if needed.

### Three.js / React Three Fiber

Use for:

-   A distinctive 3D hero centerpiece.
-   Floating abstract objects.
-   Subtle lighting and depth.
-   Limited interactive response to pointer movement.
-   Optional 3D project presentation where it adds real value.

3D must support the content, not obscure it. Provide a non-WebGL
fallback and respect reduced-motion preferences.

## 8. Responsive design and accessibility

The website must work well on:

-   Mobile phones.
-   Tablets.
-   Laptops.
-   Desktop monitors.

Requirements:

-   Mobile-first responsive layouts.
-   No horizontal overflow.
-   Readable text and comfortable tap targets.
-   Semantic HTML.
-   Accessible labels and keyboard navigation.
-   Visible focus indicators.
-   Appropriate color contrast.
-   Alt text for meaningful images.
-   `prefers-reduced-motion` support.
-   Avoid relying only on color or animation to communicate information.

## 9. Performance requirements

The owner's laptop has 16 GB RAM and Windows 11. The exact processor and
GPU should be verified from the machine rather than assumed. Development
can use the laptop, but the published site must also perform well on
ordinary customer devices.

Requirements:

-   Optimize 3D geometry, textures, and draw calls.
-   Lazy-load non-critical sections and heavy visual modules.
-   Compress and appropriately size images.
-   Avoid unnecessary React re-renders.
-   Split code where appropriate.
-   Avoid blocking the initial page load with heavy animations.
-   Use responsive image techniques.
-   Test with browser performance tools.
-   Provide a graceful fallback when WebGL is unavailable or reduced
    motion is requested.

## 10. Development environment and AI-agent workflow

Use **Google Antigravity IDE** as the primary coding environment. The
owner also has the Antigravity App and OpenCode available; do not assume
they are the same product or that one must be uninstalled.

The AI coding agent should work in small, reviewable stages:

1.  Inspect the existing workspace and verify the current environment.
2.  Explain the planned folder structure and implementation sequence.
3.  Initialize the React + Vite project.
4.  Install and configure the required dependencies using current
    official documentation.
5.  Build the design system and global styles.
6.  Implement the navigation and hero.
7.  Implement and optimize the 3D centerpiece.
8.  Build services and portfolio.
9.  Add the remaining sections.
10. Add motion and responsive behavior.
11. Run the project and inspect it in a browser.
12. Fix console errors, broken links, layout problems, and performance
    issues.
13. Prepare deployment.

### Browser and screenshot review loop

Where supported by the installed Antigravity IDE and its permissions:

1.  Start the local development server.
2.  Open the local site in the browser.
3.  Inspect the page at desktop and mobile viewport sizes.
4.  Capture screenshots of important sections.
5.  Review spacing, alignment, typography, contrast, and responsive
    behavior.
6.  Fix issues and repeat the review.

Do not claim that a screenshot, browser inspection, or test was
completed unless it actually happened. If browser access is unavailable,
tell the owner and give a clear manual preview/testing step.

### Agent behavior

-   Ask before destructive file operations.
-   Explain commands that install packages or modify project
    configuration.
-   Do not expose or request passwords, API keys, or OTPs.
-   Do not send customer messages, publish public content, spend money,
    or make payments without explicit owner approval.
-   Do not invent successful test results.
-   Keep the owner informed with concise summaries of completed work and
    remaining issues.

## 11. GitHub and Netlify deployment

Preferred publishing workflow:

1.  Create a Git repository for the project.
2.  Keep source code in GitHub.
3.  Connect the repository to Netlify.
4.  Configure the correct build command and publish directory for the
    chosen Vite setup.
5.  Deploy a preview.
6.  Test the live site on mobile and desktop.
7.  Publish only after the owner approves the result.

For a typical Vite project, the build command is `npm run build` and the
output directory is `dist`, unless the actual configuration differs.

Use free tiers initially where available. Free-tier limits and terms can
change. Do not purchase a custom domain or paid service without explicit
approval.

## 12. Content and launch checklist

Before public launch, confirm:

-   Final brand wording and logo.
-   Real contact number and email.
-   Approved service descriptions.
-   Whether draft prices should be published.
-   Rights to all images, fonts, models, and other assets.
-   Domain and trademark checks.
-   All portfolio concepts are honestly labelled.
-   Contact links work.
-   Website works on mobile and desktop.
-   No broken links or console errors.
-   Performance and accessibility have been reviewed.
-   Owner has approved the live version.

## 13. First instruction to the coding agent

**Do not generate the entire website in one giant code dump.**

Start by:

1.  Inspecting the current workspace and installed tools.
2.  Checking Node.js and npm versions.
3.  Presenting the proposed project architecture.
4.  Listing the dependencies and explaining their purpose.
5.  Creating the React + Vite foundation only after the owner approves
    the plan.

Then implement the website incrementally, previewing and testing each
major stage.

## Final quality goal

NEXORA should feel like a premium, futuristic digital studio with a
memorable cinematic hero, refined light sections, purposeful 3D visuals,
smooth scroll animations, and a credible portfolio.

The finished website must be visually impressive **and** usable,
responsive, accessible, maintainable, and fast. Never sacrifice
usability or performance merely to add more effects.
