# jordankrich.github.io

Personal AI Research & Software Engineering portfolio for **Jordan Richardson** (`https://jordankrich.github.io`), built with React 18, Vite, Tailwind CSS v4, and Recharts.

## Local Development

```bash
cd client
npm install
npm run dev
```

## Production Build & GitHub Pages Deployment

The site builds into static files under `client/dist/` with:
- `.nojekyll` to bypass Jekyll processing
- `404.html` redirect fallback + hash navigation so direct URLs never 404 on static hosting
- `.github/workflows/deploy.yml` for automated GitHub Actions deployment when merged to `main`

### Option 1: GitHub Actions (Recommended)
1. Merge this branch into `main` when ready to go live.
2. In GitHub repository **Settings → Pages**, set **Source** to **GitHub Actions**.

### Option 2: `gh-pages` branch deploy
```bash
cd client
npm run deploy
```
