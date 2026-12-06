# Ziad Kamal — personal profile site

A one-page profile for a front-end design engineer. Vite + React 18 + TypeScript (strict),
one stylesheet, all artwork drawn in SVG. No photography, no images of any kind.

## Live build

The published site at https://abdullahsameh10.github.io/ziad-kamal/ is the production build
produced by `npm run build` and copied to the repository root as `index.html`.

## Source

Everything in this `source/` folder:

```
source/
  index.html          Vite entry (mounts #root)
  package.json        scripts: dev / build / typecheck
  tsconfig.json       strict TypeScript, react-jsx
  vite.config.ts      react plugin + single-file output, relative base
  src/main.tsx        React entry
  src/App.tsx         the page: Nav, Hero, Aperture (SVG), Strip, Marquee,
                      WorkIndex, Approach, Contact, Foot
  src/styles.css      the whole design system in one file
```

## Run it

```bash
npm install
npm run dev
npm run typecheck
npm run build
```
