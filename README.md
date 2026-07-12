# Jingxiang AI Product OS

A bilingual AI Product Manager portfolio built with Astro and published at `https://valentintti.github.io/portfolio/`.

## What is included

- Chinese and English AI Product OS homepages
- Seven accessible desktop-style apps
- Three bilingual, independently linkable case studies
- A deterministic, local guided portfolio assistant
- Light/dark themes with persisted preference
- Public-safe Chinese and English one-page résumés
- Sitemap, structured data, Open Graph metadata, custom 404, and GitHub Pages workflow

## Local development

```bash
pnpm install
pnpm dev
```

Build and type-check:

```bash
pnpm build
```

## Content maintenance

- Profile, projects, app metadata, and guided answers: `src/data/content.ts`
- Shared type contracts: `src/data/types.ts`
- Main visual system: `src/styles/global.css`
- Résumé generator: `scripts/generate_resumes.py`
- Project images can replace the evidence panels in `src/components/ProjectPage.astro` when approved screenshots are available.

## Publishing

Push the default branch to the public repository `Valentintti/portfolio` and set **Settings → Pages → Source** to **GitHub Actions**. The included workflow builds and deploys on pushes to `main` or `master`.
