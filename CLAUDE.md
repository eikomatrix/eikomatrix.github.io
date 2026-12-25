# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The public eikomatrix site — `eikomatrix.github.io` via GitHub Pages (no custom domain; do not add a `public/CNAME` without the owner's decision). Astro 7 + Vue islands + Tailwind CSS v4; requires Node >= 22.12. The site is the home of the Eikomatrix Matrix Symbol Model: the format-free 2-D matrix-symbol super-model, the QR Code and rMQR format model eikomatrix-qr, its runtime bindings, and the eikomatrix command.

## Workflow

- The default branch is `main`. All work goes: branch → PR → CI (`lint`, `check`, `test`, `build`) must **pass** → merge into `main`. The Pages deploy (deploy.yml) fires on `main` pushes and `workflow_dispatch`.
- Never stage with `git add -A`; name every file.

## Commands

```sh
npm install
npm run dev      # dev server
npm run lint     # eslint
npm run check    # astro check (types)
npm test         # vitest (projects.spec, site-sanity.spec, emit-newsml.spec)
npm run build    # astro build && pagefind --site dist && node scripts/emit-newsml.mjs
npm run check:conformance   # baseline checks against dist/
```

`npm run build` builds Pagefind's search index and appends `dist/news-data/`
(the NewsML-G2 feed) to the built site. `dist/` and `.astro/` are generated —
never commit them.

## Architecture

- `src/data/projects.ts` is the **project register** — the single source of truth for the project grid, the role filter, and the About page's syntax matrix. Each entry declares `role`, `syntaxes[]` (from the `Format` union), `packaging`, and `status`, and the registry fields `crate` / `gem` / `npm` / `pypi` only where the package is actually published. The sanity tests enforce vocabulary closure and core-syntax coverage — extend them when extending the register.
- `src/data/site-symbol.ts` is the hero's QR symbol: a real QR Code for `https://eikomatrix.github.io/` produced by the published `@eikomatrix/qr` encoder (version 3, error correction M, mask 0, 29 × 29 modules, 4-module quiet zone). If the site URL changes, regenerate it with the package; do not hand-edit the rows.
- **Blog posts** are markdown in `src/pages/blog/` named `<date>-<slug>.md`, with `layout: ../../components/BlogPostLayout.astro` and frontmatter `title` / `date` / `description` / `authors: []`. The index lists them via `import.meta.glob('./*.md')` — there are no content collections. The feed is linked only via the RSS-style icon next to the index heading — **never mention the feed or site machinery in published prose**.
- **Published prose follows the house writing style** (`~/src/oimlsmart/branding/WRITING-STYLE.md`): complete declarative sentences, problem before solution, parallel enumerations, explicit boundaries, grounded claims, first-use term expansion, third person. Introductions develop their subject; they never announce infrastructure.
- Pages: `index.astro` (hero, model flow, thesis, featured grid, quickstart), `projects/index.astro`, `about.astro` (purpose, register-driven syntax × role matrix, visible h-card identity block), `guide/`, `blog/`. `BaseLayout.astro` emits the organization JSON-LD. Global heading scale, brand tokens and dark mode live in `src/styles/brand.css`; component styles are scoped and override the globals.
- Brand: Space Grotesk (display) + IBM Plex Sans (body) + JetBrains Mono (utility), teal `#00786a` as the super-model token and `#c96a0b` as the scan beam; the logo is the QR finder pattern.
- Nav and footer link only real pages — homepage section anchors are not global nav items.
- `scripts/emit-newsml.mjs` + `spoke.yaml` (`contentDir: src/pages/blog`, `outDir: dist/news-data`) constitute the Ribose news-network spoke; `test/emit-newsml.spec.ts` asserts validity, byte-determinism, and one newsItem per post.
