# Aequo — 一合

**Scientific AI Products & Computational Research Services**

Aequo (一合) is an independent research technology brand focused on practical scientific AI products, reproducible research workflows, computational modelling, and machine-learning-enabled materials research.

> Tools for research. Computation for discovery.

## V1 website

This repository contains the public-facing Aequo brand website, built with Astro and Tailwind CSS. It is designed as a static-first site for Cloudflare Pages.

### Business lines

1. **Scientific AI Products** — research Agent Skills, scientific software, and reusable automation workflows.
2. **Computational Research Services** — first-principles calculations, molecular dynamics, machine-learning interatomic potentials, and mechanism-oriented research support.

### Tech stack

- Astro 7
- TypeScript
- Tailwind CSS 4 via `@tailwindcss/vite`
- Static output, deployable to Cloudflare Pages

### Local development

Requirements: Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

### Site configuration

Edit `src/config/site.ts` to configure the site URL, brand details, public contact channel, and external form URL.

Product metadata lives in `src/data/products.ts`; service content lives in `src/data/services.ts`.

### Content and launch safeguards

- Product pages distinguish public repositories, preview-stage products, and enquiry-only offerings.
- Prices and payment links are not invented. Add them only after commercial terms are confirmed.
- Research case studies and publication claims must be based on verified, permission-cleared materials.
- Contact details and enquiry destinations must be configured before public launch.
- Never publish credentials, private source files, institutional access cookies, unpublished data, or private repository links.

## Deployment

For Cloudflare Pages, connect this repository and configure:

- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`
- Node.js version: `22.23.4` or newer

No server-side runtime is required for the initial static website.

---

© Aequo. All rights reserved, except where individual product or asset licenses state otherwise.
