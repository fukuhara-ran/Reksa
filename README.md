# Reksa Panduasa — Portfolio

React + TypeScript + Tailwind CSS v4 (Vite).

## Structure

```
src/
  components/   one file per section (Nav, Hero, Marquee, Work, ProjectCard, Stack, About, Stats, Cta, Footer, Reveal)
  data/         content.ts (edit this to change text/projects) + types.ts
  hooks/        useReveal.ts (scroll-in animation)
  App.tsx       assembles all sections
  index.css     Tailwind + design tokens (colors, animations)
```

## Run

```bash
npm install
npm run dev
```

## Edit content

Everything text-based (projects, stack, stats, socials, tech marquee) lives in
`src/data/content.ts` — no need to touch component files to update copy.

## Build

```bash
npm run build
```
