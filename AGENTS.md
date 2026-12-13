# AGENTS.md

Engineering rules and architecture conventions for this portfolio repository.

## Source of Truth

- `docs/resume.pdf` is the single source of truth for personal facts, dates, metrics, roles, skills, and education.
- Extract all personal data into typed modules in `src/content/`. Components must never hardcode personal facts.
- Never invent skills, metrics, clients, testimonials, years of experience, or project outcomes.
- Omit any optional link or field until confirmed; never render placeholder copy.

## Directory Structure

```text
docs/                  canonical resume source (`resume.pdf`)
public/                static assets served at root (`resume.pdf`, favicons, og-image)
scripts/               build-time prerendering and static SEO asset scripts
src/
  assets/              images, self-hosted fonts, portrait template
  components/ui/       reusable primitives (`Button`, `Card`, `SectionHeader`, `Tag`, `Reveal`)
  components/layout/   `Header`, `Footer`, `ConnectButton`
  sections/            one folder per page section (`Hero`, `Capabilities`, `Skills`, `Work`, `Experience`, `Education`, `Contact`)
  content/             typed data extracted from `docs/resume.pdf`
  hooks/               `useTheme`, `useScrollStop`, `useReveal`
  styles/              `tokens.css`, `global.css`
  types/               shared TypeScript interfaces
  utils/               pure helpers and icon mappings
```

## Coding & Naming Conventions

- Components and their folders: `PascalCase` (e.g., `ConnectButton/ConnectButton.tsx`).
- One component per file, with its CSS Module (`ComponentName.module.css`) beside it. Keep files concise and split files over ~150 lines.
- Hooks: `useCamelCase` (e.g., `useTheme.ts`).
- Variables and functions: `camelCase`.
- Constants: `UPPER_SNAKE_CASE`.
- Booleans: prefix with `is`, `has`, or `can`.
- Strict separation of content (`src/content/`), logic (`src/hooks/`, `src/utils/`), and presentation (`src/components/`, `src/sections/`).
- TypeScript `strict` mode: no `any`, no dead code, no `console.log`, no duplicated markup.
- Comments explain _why_, not _what_.
- Adding a project or skill must only require editing `src/content/` (and adding an asset if needed).

## Styling & Design Tokens

- CSS Modules + CSS custom properties defined in `src/styles/tokens.css`. No raw colour, spacing, radius, font, or motion values inside component stylesheets.
- Light theme default (`#FAFBFC` background, `#14181D` text, `#0F6B4F` accent) with dark theme token overrides, system preference fallback, `localStorage` persistence, and zero theme flash.
- Respect `prefers-reduced-motion` across CSS and `motion` animations. Animate only `transform` and `opacity` for scroll and hover effects.
- Prerendered HTML must remain fully visible and readable if JavaScript fails or is disabled.

## Quality & Git Workflow

- ESLint, Prettier, TypeScript (`tsc --noEmit`), and production build (including static prerender) must pass with zero errors or warnings.
- Use small commits with Conventional Commit messages (`feat:`, `fix:`, `chore:`, `docs:`, `style:`, `refactor:`).
