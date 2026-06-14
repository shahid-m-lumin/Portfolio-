# Muhammed Shahid M — Portfolio

A modern, responsive personal portfolio website built with pure HTML, CSS, and JavaScript. No frameworks or build steps required.

## Features

- **Dark / Light mode** — respects system preference, persists across sessions
- **Mobile-first responsive** — works on all screen sizes
- **Smooth scroll navigation** with active link highlighting
- **Scroll-reveal animations** via Intersection Observer (respects `prefers-reduced-motion`)
- **SEO-friendly** meta tags and semantic HTML
- **Fast loading** — no build step, minimal dependencies (Google Fonts only)
- **Accessible** — ARIA labels, keyboard navigation, focus management

## Project Structure

```
portfolio/
├── index.html        # Main HTML file
├── css/
│   └── style.css     # All styles (design tokens, components, responsive)
├── js/
│   └── main.js       # Theme toggle, nav, scroll effects, copy email
├── vercel.json       # Vercel deployment config
└── README.md
```

## Deploy to Vercel

### Option 1 — Vercel CLI

```bash
npm i -g vercel
vercel --prod
```

### Option 2 — Vercel Dashboard

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import the repository
4. Framework Preset: **Other**
5. Click **Deploy**

No additional configuration needed — `vercel.json` handles everything.

## Local Development

Just open `index.html` in any browser. No server or build step required.

```bash
# Or use a simple local server:
npx serve .
```

## Customization

- **Colors:** Edit CSS custom properties in `:root` and `[data-theme="light"]` inside `css/style.css`
- **Content:** All text is in `index.html` — update directly
- **Contact email:** Update `mhdshahimkl@gmail.com` in both `index.html` and `js/main.js`
