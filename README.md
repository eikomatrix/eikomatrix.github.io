# eikomatrix-site

Public site for **eikomatrix** — the Eikomatrix Matrix Symbol Model, the
format-free 2-D matrix-symbol super-model: the `Matrix` module grid and its
quiet zone, the `ToMatrix` and `FromMatrix` projection traits, and the shared
`LossReport`.

Built with [Astro](https://astro.build), Vue islands, and Tailwind CSS v4.
Served from `eikomatrix.github.io` via GitHub Pages (no custom domain is set;
a custom domain would need a `public/CNAME`).

Sibling sites: [eikogram](https://www.eikogram.org), the vector super-model
(the Eikogram Drawing Model), and [eikopixel](https://www.eikopixel.org), the
raster super-model (the Eikogram Pixel Model).

## Develop

```sh
npm install
npm run dev
```

## Verify

```sh
npm run lint     # eslint
npm run check    # astro check (types)
npm test         # vitest — register sanity (links, roles, MECE), NewsML feed
npm run build    # production build into dist/ (Astro, Pagefind, NewsML-G2)
npm run check:conformance   # baseline site checks against dist/
```

## Structure

- `src/data/projects.ts` — the project register (single source of truth for
  the grid and the filter island). Every entry is a real repository; registry
  links exist only for published packages.
- `src/data/site-symbol.ts` — the QR symbol drawn in the hero: a real QR Code
  for `https://eikomatrix.github.io/` produced by the published `@eikomatrix/qr`
  package.
- `src/components/ModelFlow.astro` — the signature diagram: eikomatrix at the
  centre, `eikomatrix-qr` projecting through the traits, the runtime bindings
  and the command, with eikogram and eikopixel beside it.
- `src/components/Quickstart.astro` — verified snippets; do not add one that
  does not follow from the published package documentation.
