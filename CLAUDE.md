# Ash Designs — Claude Code Guide

## Project Overview

Multi-brand portfolio site built with React 19, TypeScript, Vite, and SCSS Modules. The `:subbrand` URL parameter (`ah`, `gamehive`, `loliware`, `coo`) drives which brand's layout and pages render.

## Dev Commands

```bash
npm run dev       # start Vite dev server at localhost:5173
npm run build     # tsc + vite build → dist/
npm run preview   # preview production build
npm run deploy    # gh-pages deploy to GitHub Pages
```

## Architecture

```
src/
├── App.tsx                     # All routes — nested under /:subbrand/*
├── main.tsx                    # Entry point, imports App.scss globally
├── config/subbrandConfigs.ts   # Single source of truth for brand names + nav
├── components/
│   ├── Layout/BrandLayout.tsx  # Picks header/footer based on subbrand param
│   ├── Header/<Brand>/         # Brand-specific headers, all use NavList
│   ├── Footer/<Brand>/         # Brand-specific footers, all use NavList
│   └── NavList/NavList.tsx     # Shared nav renderer (NavLink with isActive)
├── pages/<Page>/               # One folder per page, .module.scss alongside
├── assets/images/index.ts      # Barrel export — always import images from here
└── styles/
    ├── _variables.scss         # All design tokens (colors, type, spacing, breakpoints)
    └── App.scss                # Global reset and .layout / .content flex setup
```

## Routing

- Routes live in `App.tsx` as `<Route path=":subbrand/*">` nested children.
- Nav paths are defined in `src/config/subbrandConfigs.ts` — **this is the only place to add/change nav links**.
- Absolute paths (e.g. `/loliware/web`) cross between brands; relative paths (e.g. `about`) stay within the current subbrand.
- BrandLayout guards against unknown subbrands and redirects to `/ah`.

## Styling Rules

- Always use CSS Modules (`.module.scss`), never global class names on page/component elements.
- Import variables at the top of every SCSS file: `@use '../../styles/variables' as *;`
- Use SCSS parent selector nesting (`&Wrapper`, `&Title`) for child variants — not full BEM (`--`, `__`).
- Mobile-first: base styles are mobile, `@media (min-width: $breakpoint-*)` adds desktop enhancements.
- Use variables for all colors, font sizes, spacing, and breakpoints — no magic numbers.

## TypeScript Rules

- Page components: plain arrow function (`const Home = () => { ... }`).
- Shared/layout components: `React.FC<Props>` with explicit prop type.
- Prop types: `type [Name]Props = { ... }` — use `type`, not `interface`. Mark array props `readonly`.
- Config types: derive from the config object using `keyof typeof` and `as const`.

## Key Files to Know

| File | Purpose |
|------|---------|
| `src/config/subbrandConfigs.ts` | Nav items and brand names for all subbrands |
| `src/styles/_variables.scss` | Every design token used across brands |
| `src/styles/App.scss` | Global reset; `.layout` / `.content` flex shell |
| `src/assets/images/index.ts` | All image imports — use `images.X`, never relative imports in components |
| `src/components/NavList/NavList.tsx` | Shared nav component used by every header and footer |
