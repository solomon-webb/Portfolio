# Solomon Digital — React Portfolio (`portfolioReact`)

> **Ideas Engineered. Experiences Delivered.**

Personal portfolio web application for **Solomon Towolawi** (Solomon Digital / SoloVibe), a Front-End Developer based in Lagos, Nigeria. Built with React 19, React Router 7, Vite 8, and Tailwind CSS 4.

## Features

- **Multi-Page SPA Routing**: `Home` (`/`), `About` (`/about`), `Skills` (`/skills`), `Services` (`/services`), `Portfolio` (`/portfolio`), and `Contact` (`/contact`), with scroll restoration on route transitions.
- **Light / Dark Theme Toggle**: Persisted in `localStorage` via `ThemeContext` (`src/context/ThemeContext.jsx`).
- **Scroll-Reveal Animations**: `useReveal` (`src/hooks/useReveal.js`) observes `.fade-in-section` elements with `IntersectionObserver`.
- **Interactive Portfolio & Services**: Filterable project grid (*PhoneNet*, *TaskFlow*, *NFT Market*, *Weather App*, *Calculator*, *Netflix Clone*), featured project breakdown, and reusable `Modal` (`src/components/Modal.jsx`) for project and service details.
- **Contact & FAQ**: Expandable FAQ accordion and a contact form that formats and opens a WhatsApp message, alongside direct email and social links.

## Tech Stack

- **React** `^19.3.1` & **React DOM** `^19.3.1`
- **React Router DOM** `^7.18.7`
- **Tailwind CSS** `^4.3.5` (`@tailwindcss/vite`) + custom stylesheets (`src/styles/global.css`, `src/pages/*.css`)
- **Vite** `^8.3.6` (`@vitejs/plugin-react`)
- **Font Awesome** `6.5.0` (loaded via CDN in `index.html`)
- **ESLint** `^10.14.0`

## Getting Started

```bash
npm install
npm run dev
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build production assets into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the codebase |

## Folder Overview

- `src/components/` — `Navbar`, `Footer`, `Layout`, `Modal`
- `src/context/` — `ThemeContext` for light/dark mode
- `src/hooks/` — `useReveal` scroll-reveal hook
- `src/pages/` — `Home`, `About`, `Skills`, `Services`, `Portfolio`, `Contact` and page-specific CSS
- `src/styles/` — `global.css` shared styles
- `public/images/` — Portfolio and profile images

## Resume Asset

Download buttons link to `/portfolio/Beige Dark Gray Minimalist Web Developer Resume.pdf`. Ensure the file is placed in `public/portfolio/Beige Dark Gray Minimalist Web Developer Resume.pdf` so the download links resolve.
