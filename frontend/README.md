# Champion Connect (Frontend)

Static, mobile-first prototype built with React + TypeScript + Vite.

## Local dev

From the repo root:

```bash
cd frontend
npm install
npm run dev
```

## Static production build

```bash
cd frontend
npm run build
npm run preview:dist
```

Notes:

- This project is configured for static hosting (including GitHub Pages) by using a relative Vite base path (`base: "./"`).

## Deploy to GitHub Pages

This repo includes a GitHub Actions workflow that builds `frontend/` and publishes `frontend/dist` to GitHub Pages.

1) Push to the `main` branch.
2) In GitHub: **Settings → Pages**
   - Source: **GitHub Actions**
3) Wait for the workflow **Deploy Frontend to GitHub Pages** to complete.

If you rename the default branch (or want deployments from another branch), update the workflow trigger in `.github/workflows/deploy-pages.yml`.
