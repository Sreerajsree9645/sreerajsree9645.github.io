# Portfolio Website Prompt (Reusable)

Attach your resume PDF to the chat alongside this prompt (you can add or swap your portrait photo and external resume Drive link later).

## Role & Goal

You are a senior front-end engineer and designer. Build a personal portfolio website from my attached resume PDF, designed to attract full-time job and freelance enquiries quickly and credibly.

## Source of Truth & Initial Setup

1. Copy the attached resume PDF into `docs/resume.pdf` (single source of truth) and `public/resume.pdf` (default download link until an external Google Drive URL is supplied).
2. Extract all personal facts, dates, metrics, roles, skills, and education into typed modules under `src/content/`. Components must never hardcode personal facts.
3. Never invent skills, metrics, clients, testimonials, years of experience, or project outcomes.
4. Before writing application code, read the resume PDF, send me:
   - the extracted content summary,
   - any missing or unconfirmed items (GitHub URL, WhatsApp number confirmation, canonical domain/GitHub Pages target, live project/repo links, external Drive resume URL, certifications),
   - the section plan and design outline,
     and **wait for my approval**. Omit any unconfirmed optional links cleanly with zero placeholder copy.

## Portrait Image (Add Later)

- Do not generate or fetch stock/AI portraits.
- On initial build, render a clean, theme-aware geometric/monogram SVG placeholder (`PortraitTemplate`) inside the Hero portrait orb, while supporting an optional `portraitSrc` field in `src/content/profile.ts` so I can drop in my own image later in one line.
- Document in `README.md` how to add a portrait image later under `src/assets/` (and if a high-resolution PNG is added later, optimize it to a ~768px transparent WebP for fast LCP).

## Tech Stack

- React, Vite, TypeScript (`strict` mode).
- CSS Modules + CSS custom properties in `src/styles/tokens.css`. No UI kits or templates.
- `motion` (`motion/react`) for interactive popover/panel transitions.
- `react-icons` (Simple Icons, Devicon, and Lucide sets, imported individually).
- Self-hosted variable fonts: `@fontsource-variable/schibsted-grotesk` (headings) and `@fontsource-variable/source-sans-3` (body).
- Build-time static HTML prerendering via `src/entry-server.tsx` (`vite build --ssr`) and `scripts/prerender.mjs` so the full page remains readable if JavaScript fails or is disabled.
- Keep dependencies minimal and justify each one.

## Visual & Color System

- **Palette:** Blue accent spectrum `#c2c4ff`, `#a8afff`, `#7c8eff`, `#556dff`, `#004aff`.
  - Light theme (default): `#fafbff` background, `#141824` primary text, `#004aff` primary accent (WCAG AA contrast on light surfaces), `#556dff` / `#7c8eff` / `#c2c4ff` supporting tones.
  - Dark theme: `#0b0e18` background, `#121728` elevated surface, `#eef1ff` text, `#a8afff` / `#7c8eff` accents.
  - Follow `prefers-color-scheme` on first visit, persist user toggles in `localStorage`, and inject a synchronous `<head>` pre-paint script in `index.html` to prevent any theme flash.
- **Borderless Gradient Cards:** Do not put hard outer borders or thick colored top/left border strips on cards, capability tiles, or skill pills. Use a soft theme-based gradient (`--color-card-gradient`) with subtle shadow elevation in both light and dark modes.
- **Typography & Scale:** Fluid, readable scale across the full-width layout (`--container-max: 98rem`):
  - Hero `h1` up to `~4.65rem` (`74px`), section `h2` up to `~2.95rem` (`47px`), body/bullet copy `clamp(1.0625rem, 1.02rem + 0.25vw, 1.1875rem)` (`17–19px`) with `1.66` line-height and `62ch–64ch` line measures.
  - All colors, spacing, radii, typography, and motion durations come from `src/styles/tokens.css`—zero raw values in component stylesheets.
- **Do not use:** emoji as icons, stock or AI-generated photos, fake terminal windows, animated counters, typewriter effects, or generic fluff phrases ("passionate developer", "crafting digital experiences", "seamless", "cutting-edge").

## Layout & Sections (In Order)

Skip any section the resume cannot support.

1. **Floating Glassbar Header (`max-width: 58rem`, centered):**
   - Frosted translucent pill (`backdrop-filter: blur(16px)`).
   - Streamlined navigation containing only: brand mark + name, **About me**, **Experience**, **Skills**, **Education**, a pill-rounded **Contact** CTA button, and a light/dark theme toggle (plus mobile drawer toggle below `52rem`).
   - Slowly hides (`opacity: 0; translateY(-130%)` over `~460ms`) while scrolling and slowly reveals ~320ms after scrolling stops (`useScrollStop`), staying visible while focused or open.

2. **Full-Screen Hero (`100svh`, full width) + Docked Key-Tech Marquee:**
   - Ambient radial `#c2c4ff` wash and subtle curved SVG orbital lines in the backdrop.
   - Left column:
     - 3-line display `h1`: `"Hi,"` on top, `"I’m <Full Name>"` in bold below, and the engineering domain/role line in accent blue below that.
     - Plain, specific summary paragraph.
     - Pill-rounded (`border-radius: 9999px`) **View work** and **Download resume** buttons.
     - Circular `44px` icon links for confirmed quick links (Email, LinkedIn, GitHub).
     - Do not add a location/experience metadata strip below the hero icons.
   - Right column:
     - Soft circular `#c2c4ff` orb with floating blue geometric squares and dots framing the `PortraitTemplate` initially (or `portraitSrc` once an image is added later).
   - **Hero Bottom Docked Marquee:**
     - Minimal edge-faded horizontal strip docked at the bottom edge of the Hero (`100svh` fit).
     - Auto-scrolls slowly (`~56s`) from **right to left** (`translateX(0)` → `translateX(-50%)`).
     - Shows **only key technologies** with transparent muted-gray monochrome logos, ordered strictly: **Backend → Cloud → Frontend → Databases → DevOps/Testing/AI**. Pauses on hover and collapses cleanly under `prefers-reduced-motion`.

3. **About Me (`#about`):**
   - **Left column:** Detailed multi-paragraph engineering narrative + compact key facts (`Current Role`, `Location`, `Degrees`) derived strictly from `docs/resume.pdf`.
   - **Right column:** `2×2` grid of **4 compact square capability cards** (`aspect-ratio: 1 / 1`, generous spacing, borderless theme gradient) showing **only** a bespoke blue-themed vector SVG illustration and the capability title, scaled to fit comfortably alongside the About Me text height.

4. **Skills & Tools (`#skills`):**
   - Horizontal editorial rows ordered strictly: **Back End & APIs → Front End & Mobile → Cloud & Networking → DevOps, Testing & AI → Databases & Caching** (plus **Engineering Practices** tags).
   - Render authentic **colorful original brand logos** (with light/dark contrast adjustments) inside borderless gradient pill chips. No percentage bars or star ratings.

5. **Selected Work (`#work`):**
   - Full-width borderless theme-gradient project cards.
   - **Left side of card:** Tall (`min-height: 17.5rem`) custom SVG schematic illustration; below it a row with **Project Name** on the left and **muted company/client context** on the right; **role/position** directly underneath; concise project summary; and **rounded stack pills with colorful brand logos** (plus live/repo links only if confirmed). Omit extra status badges like "Production SaaS".
   - **Right side of card:** Clean bulleted list of technical accomplishments with the **verified outcome/result** included as a bullet point (no separate collapse header or separate result banner).

6. **Experience (`#experience`) & Education (`#education`):**
   - Matching vertical timelines with node markers (accent-filled marker on the latest entry), title + accented organization/institution line, monospace date/location metadata, and concise bullet highlights.

7. **Contact (`#contact`) & Footer:**
   - Invitation for full-time roles and freelance work paired with confirmed contact rows (`mailto:`, `tel:`, `wa.me/`, LinkedIn, GitHub), followed by a minimal footer with back-to-top and resume download links.

8. **Floating "Let's connect" Pill (`ConnectButton`):**
   - Fixed bottom-right above safe areas and clear of the Hero bottom marquee (`bottom: ~4.5rem`).
   - Hides while scrolling and returns ~300ms after scroll stops; stays visible while open or focused.
   - Expands **vertically upward** (`flex-direction: column`) to reveal icon buttons for confirmed contact methods; closes on outside click or `Escape`; fully keyboard accessible with `44px+` touch targets.

## Motion & Accessibility

- Staggered scroll-reveal animations (`useReveal` + `Reveal`) animating only `transform` and `opacity`. Apply `data-reveal="pending"` strictly post-hydration for below-the-fold elements so prerendered SSR HTML is always 100% visible if JS fails.
- Respect `prefers-reduced-motion: reduce` everywhere.
- One `h1`, semantic landmarks, logical heading hierarchy, descriptive `alt` text, visible `:focus-visible` states, WCAG AA contrast, zero horizontal overflow from `320px` to large desktop.

## SEO & Deployment Assets

- Unique `<title>` and `<meta name="description">` with name, role, and location from the resume.
- Canonical URL, Open Graph and Twitter card tags, generated `og-image.png` (`1200×630`), `favicon.svg`, `favicon-32x32.png`, `apple-touch-icon.png`.
- JSON-LD `Person` schema with `sameAs` links.
- Build-time `dist/sitemap.xml` and `dist/robots.txt` via `scripts/prerender.mjs`, configurable via `VITE_SITE_URL` and `VITE_BASE_PATH` for GitHub Pages.
- Provide post-deployment Google Search Console and Bing Webmaster Tools verification steps.

## Code Conventions (`AGENTS.md`) & Workflow

Create `AGENTS.md` before coding and enforce:

- `PascalCase` components/folders (one component per file with `ComponentName.module.css` beside it, keep files concise ~150 lines max), `useCamelCase` hooks, `camelCase` functions/vars, `UPPER_SNAKE_CASE` constants, `is`/`has`/`can` booleans.
- Strict separation of `src/content/`, `src/hooks/`, `src/utils/`, `src/components/`, and `src/sections/`. Adding a project or skill should only require editing `src/content/`.
- No `any`, no dead code, no `console.log`. Comments explain _why_, not _what_.
- Zero errors/warnings across Prettier, ESLint (`strictTypeChecked`), `tsc -b`, and `npm run build` (client + SSR + prerender).
- Verify in headless Chrome at `320px` mobile and `1440px` desktop (both themes, interactive controls, zero console errors) and run mobile Lighthouse (`>= 95` target across Performance, Accessibility, Best Practices, and SEO).
- Commit work in small Conventional Commits and write a complete `README.md` covering setup, updating `src/content/`, adding a portrait photo later, switching to an external Drive resume URL, and GitHub Pages deployment.
