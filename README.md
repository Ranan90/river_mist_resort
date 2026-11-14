# RiverMist Resort

Website for **RiverMist Resort**, a tranquil riverside retreat in Nilambur, Kerala.

> This repository is currently in the **initial project setup** phase. The homepage
> design, content, CMS integration and third-party services will be added in later
> phases.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router)
- [React](https://react.dev) 19
- [TypeScript](https://www.typescriptlang.org) 5
- [Tailwind CSS](https://tailwindcss.com) 4
- [ESLint](https://eslint.org) 9 (`eslint-config-next`)
- [Lucide React](https://lucide.dev) icons

## Requirements

- Node.js 20.9 or newer (developed with Node.js 24 LTS)
- npm

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command         | Description                     |
| --------------- | ------------------------------- |
| `npm run dev`   | Start the development server    |
| `npm run build` | Create a production build       |
| `npm run start` | Serve the production build      |
| `npm run lint`  | Run ESLint                      |
| `npm run typecheck` | Run the TypeScript compiler |

## Project structure

```text
public/
  fonts/                     # Self-hosted font files (when needed)
  images/                    # Site imagery
  videos/
    rivermist-hero.mp4.mp4   # Client-supplied hero video (do not modify)
src/
  app/                       # App Router entry points
    layout.tsx               # Root layout, fonts and metadata
    page.tsx                 # Homepage placeholder
    globals.css              # Tailwind entry, design tokens, base styles
  components/
    layout/                  # Header, footer, navigation
    home/                    # Homepage sections (later phase)
    ui/                      # Reusable UI primitives
  lib/                       # Site config, fonts and shared utilities
  types/                     # Shared TypeScript types
```

## Asset notes

- The client-supplied hero video is stored at
  `public/videos/rivermist-hero.mp4.mp4`. Its filename and contents are kept
  exactly as delivered.

## Roadmap

- [ ] Homepage design and content
- [ ] Sanity CMS integration
- [ ] Maps and booking integrations
