# Parth Bansal — Developer Portfolio

Personal portfolio built with React, Vite, Tailwind CSS, Framer Motion, and Spline 3D.

## Project Structure

```text
Portfolio/
├── public/                 # Static assets (images, favicon.svg, Resume.pdf)
├── src/
│   ├── components/         # UI sections (Hero, About, Skills, Projects, Education, Resume, Contact, etc.)
│   ├── data/               # Structured portfolio data (projects.js)
│   ├── App.jsx             # Root application layout
│   ├── index.css           # Global styles, theme variables, and animations
│   └── main.jsx            # Application entry point
├── .env.example            # Environment variable template
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## Environment Setup

Copy `.env.example` to `.env` and add your Web3Forms access key:

```bash
cp .env.example .env
```

```env
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key_here
```

> `.env` is ignored by Git and will not be committed. When deploying to Vercel, Netlify, or GitHub Pages/Actions, configure `VITE_WEB3FORMS_ACCESS_KEY` in your hosting provider's Environment Variables.

## Development & Verification

```bash
npm install      # Install dependencies
npm run dev      # Start local dev server
npm test         # Run Vitest unit tests
npm run lint     # Run ESLint (max-warnings=0)
npm run build    # Build production bundle into dist/
npm run preview  # Preview production build locally
```

## Deployment

- **Vercel / Netlify:** Connect the GitHub repository, set build command to `npm run build`, output directory to `dist`, and add `VITE_WEB3FORMS_ACCESS_KEY` under Environment Variables.
