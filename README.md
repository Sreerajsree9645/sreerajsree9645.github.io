# Sreeraj T — Portfolio Website

Personal portfolio built with React, Vite, TypeScript (strict), CSS Modules, `motion`, `react-icons`, and build-time static HTML prerendering.

All personal facts, dates, metrics, skills, and education are sourced from `docs/resume.pdf` and stored in typed modules under `src/content/`.

## Local Development

```bash
npm install
npm run dev
```

## Quality Checks & Build

```bash
npm run format:check
npm run lint
npm run build
npm run preview
```

`npm run build` runs TypeScript type-checking (`tsc -b`), builds the client bundle (`dist/`), builds the SSR bundle (`dist-server/`), prerenders `App` into static HTML (`dist/index.html`), and generates `dist/sitemap.xml` and `dist/robots.txt`.

## Updating Content

- **Profile, contacts, portrait & resume link:** edit `src/content/profile.ts`
  - **Portrait photo:** add your image to `src/assets/` (for example `src/assets/portrait.webp`), import it in `src/content/profile.ts`, and set `portraitSrc` and `portraitAlt` on `PROFILE`.
  - **External Google Drive resume link:** set `resumeUrl` in `src/content/profile.ts` to your public Drive link and set `isResumeExternal: true`. Keep `docs/resume.pdf` updated as the canonical source of truth.
- **Capabilities:** edit `src/content/capabilities.ts`
- **Skills & engineering practices:** edit `src/content/skills.ts`
- **Projects (live/repo links & details):** edit `src/content/projects.ts` (`liveUrl` and `repoUrl` are optional and rendered automatically when provided)
- **Experience & Education:** edit `src/content/experience.ts` and `src/content/education.ts`
- **Navigation & site metadata:** edit `src/content/site.ts` and `index.html`

## Deploying to GitHub Pages

1. Push the repository to GitHub (`sreerajsree9645/<repo-name>` or `sreerajsree9645.github.io`).
2. If deploying to a project repository (`https://sreerajsree9645.github.io/<repo-name>/`), build with:
   ```bash
   VITE_SITE_URL="https://sreerajsree9645.github.io/<repo-name>" VITE_BASE_PATH="/<repo-name>/" npm run build
   ```
   For a user site (`https://sreerajsree9645.github.io/`), the default `npm run build` works directly.
3. Publish the `dist/` directory via GitHub Actions (`actions/deploy-pages`) or `gh-pages`.

## Search Console & Webmaster Setup (Post-Deployment)

1. **Google Search Console:** open Search Console, add a URL-prefix property for your deployed GitHub Pages URL, verify ownership via the HTML file or meta tag method, and submit `sitemap.xml`.
2. **Bing Webmaster Tools:** sign in to Bing Webmaster Tools, import your verified property from Google Search Console (or verify via meta tag), and submit `sitemap.xml`.
