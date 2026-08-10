# The Divine Website

## Project Overview

This repository contains the animated marketing website for The Divine Landscape Architects. It preserves the studio's existing public content and original media while presenting it as a responsive, editorial single-page experience.

## Architecture

- `src/routes/__root.tsx` defines the document shell, metadata, and global stylesheet.
- `src/routes/index.tsx` contains the single-page content, data collections, responsive menu, and Intersection Observer behavior.
- `src/styles.css` defines the complete visual system, responsive layouts, and motion behavior.
- `public/images/` contains project and team imagery sourced from the studio's existing website.
- `src/router.tsx` configures TanStack Router and scroll restoration.
- `netlify.toml` contains the Netlify build and local development settings.

## Technology

- TanStack Start and TanStack Router
- React 19 and TypeScript
- Vite and Tailwind CSS 4
- Lucide React icons
- Netlify deployment adapter

## Conventions

- Keep public-facing copy factual and based on the existing The Divine website.
- Use PascalCase for React components and camelCase for variables and functions.
- Keep page-specific data near the page component unless it becomes shared across routes.
- Use CSS custom properties for visual tokens and transform/opacity for animations.
- Preserve `prefers-reduced-motion` behavior whenever adding motion.
- Keep images in `public/images/` with descriptive kebab-case filenames and meaningful alt text.

## Design Decisions

- The project is intentionally a single scrolling page so navigation, motion, and storytelling remain continuous.
- Scroll reveals use the browser Intersection Observer rather than an animation dependency.
- The horizontal team rail is touch-scrollable on smaller screens.
- Contact actions use direct email links; the site does not store visitor data.

## Local Development

Install dependencies with `pnpm install`, then run `pnpm dev`. The Netlify deployment build uses `vite build` and publishes `dist/client`.
