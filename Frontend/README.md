# Lunar Orbit Consultancy — Corporate Website

Official corporate website for **Lunar Orbit Consultancy** (IT Consulting, US Staffing & Technology Recruitment), built with React, Vite, Tailwind CSS, React Router, Framer Motion, and Lucide React.

## Tech Stack

- **Framework:** React 19 + Vite
- **Language:** JavaScript (ES Modules)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router (`react-router-dom`)
- **Animation:** Framer Motion (`framer-motion`)
- **Icons:** Lucide React (`lucide-react`)

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run the linter:

```bash
npm run lint
```

## Project Architecture

```text
├── public/                 # Static public assets (favicon, etc.)
└── src/
    ├── assets/             # Logos, images, and static media
    ├── components/         # Reusable UI components
    ├── config/             # Centralized brand tokens & app configuration
    │   └── theme.js        # Brand colors, layout, and motion tokens
    ├── data/               # Centralized content & illustrative demo data
    ├── hooks/              # Custom React hooks
    ├── layouts/            # Page layout shells (navbar, footer, wrappers)
    ├── pages/              # Route-level page components
    ├── styles/             # Global styles and Tailwind theme configuration
    │   └── global.css      # Tailwind CSS entry & base/accessibility rules
    ├── App.jsx             # Root router configuration
    └── main.jsx            # Application entry point
```

## Brand Palette

- **Midnight Navy:** `#030B2B`
- **Lunar Gold:** `#F6B91A`
- **Orbit Cyan:** `#159DD1`
- **White:** `#FFFFFF`
- **Light Background:** `#F4F7FB`
- **Secondary Navy:** `#263650`
