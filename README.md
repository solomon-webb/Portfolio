# Solomon Digital — Front-End Developer Portfolio

> **Ideas Engineered. Experiences Delivered.**

Personal portfolio web application for **Solomon Towolawi** (Solomon Digital / SoloVibe), a Front-End Developer based in Lagos, Nigeria. Built as a multi-page single-page application (SPA) with React, React Router, Vite, and Tailwind CSS.

## Features

- **Multi-Page Navigation (`react-router-dom`)**: Dedicated routes for `Home` (`/`), `About` (`/about`), `Skills` (`/skills`), `Services` (`/services`), `Portfolio` (`/portfolio`), and `Contact` (`/contact`), with automatic scroll-to-top on navigation.
- **Persistent Light / Dark Theme**: `ThemeProvider` (`src/context/ThemeContext.jsx`) toggles `dark-mode` on `document.body` and saves the preference in `localStorage`.
- **Scroll-Reveal Animations**: Custom `useReveal` hook (`src/hooks/useReveal.js`) using `IntersectionObserver` to animate `.fade-in-section` blocks on scroll across route changes.
- **Interactive Portfolio Showcase**: Category filtering (`All Projects`, `Websites`, `Landing Pages`, `UI Designs`), a featured case study (*PhoneNet – E-commerce Website*), and project detail modals (`Modal.jsx`).
- **Interactive Services & Contact Pages**: Service breakdown modals, FAQ accordion, and a contact form that opens a pre-filled WhatsApp message alongside direct email and social links.
- **Responsive Navigation**: Desktop navbar and mobile slide-out drawer that closes automatically on route changes.

## Tech Stack

- **Framework**: React 19, React DOM 19
- **Routing**: React Router DOM 7 (`BrowserRouter`)
- **Build Tool**: Vite 8 (`@vitejs/plugin-react`)
- **Styling**: Tailwind CSS 4 (`@tailwindcss/vite`), custom global and page-scoped CSS (`src/styles/global.css`, `src/pages/*.css`)
- **Icons**: Font Awesome 6.5.0 (CDN)
- **Linting**: ESLint 10 (`@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

## Project Structure

```text
Portfolio/
├── README.md
└── portfolioReact/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── eslint.config.js
    ├── public/
    │   └── images/
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── components/
        │   ├── Footer.jsx
        │   ├── Layout.jsx
        │   ├── Modal.jsx
        │   └── Navbar.jsx
        ├── context/
        │   └── ThemeContext.jsx
        ├── hooks/
        │   └── useReveal.js
        ├── pages/
        │   ├── About.jsx / about.css
        │   ├── Contact.jsx / contact.css
        │   ├── Home.jsx
        │   ├── Portfolio.jsx / portfolio.css
        │   ├── Services.jsx / services.css
        │   └── Skills.jsx / skills.css
        └── styles/
            └── global.css
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended) and npm

### Installation & Local Development

```bash
git clone https://github.com/solomon-webb/Portfolio.git
cd Portfolio/portfolioReact
npm install
npm run dev
```

### Available Scripts

Run inside `portfolioReact/`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build the production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Notes

- Resume download buttons link to `/portfolio/Beige Dark Gray Minimalist Web Developer Resume.pdf` inside `portfolioReact/public/`. Place the PDF at `portfolioReact/public/portfolio/Beige Dark Gray Minimalist Web Developer Resume.pdf` to enable downloads locally and in production builds.

## Contact

- **Developer**: Solomon Towolawi (Solomon Digital)
- **Email**: [towolawisolomon0@gmail.com](mailto:towolawisolomon0@gmail.com)
- **GitHub**: [github.com/solomon-webb](https://github.com/solomon-webb)
- **LinkedIn**: [Towolawi Solomon](https://www.linkedin.com/in/towolawi-solomon-9096bb362)
