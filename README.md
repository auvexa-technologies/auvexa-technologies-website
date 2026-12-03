# Auvexa Technologies website

React + Vite + Tailwind CSS v4 + Lucide. Single-page site with nine sections, light/dark theme, particle background.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Adding images
Images are optional. Put files in `src/assets/images/<folder>/` with the exact names listed in
`src/assets/images/README.md` and they appear automatically. Until then, neutral empty slots are shown.

## Notes
- Theme is stored in localStorage under `auvexa-theme` (see `src/context/ThemeContext.jsx`).
- Contact form uses `mailto:`. Connect a backend or email service before production.
- Founder links: edit `founders` in `src/data/site.js` (a `null` link shows a disabled icon).
