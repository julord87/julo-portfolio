# julianmzg.com.ar

Portfolio of Julian Martinez Gomez, technical event director. Live at https://julianmzg.com.ar (English) and https://julianmzg.com.ar/es (Spanish).

## Stack

- React 18 + Vite 5, Tailwind CSS
- Prerendered at build time (static HTML for `/` and `/es`), hydrated on the client
- Deployed on Vercel

## Development

```bash
npm install
npm run dev      # local server with hot reload
npm run lint     # ESLint
npm run build    # client build + SSR build + prerender into dist/
npm run preview  # serve dist/ locally
npm test         # Playwright smoke tests against dist/ (run build first)
```

## Where things live

- `src/data/db.js`: projects, events, music, testimonials (English)
- `src/data/db.es.js`: Spanish overrides for those entries, by id
- `src/data/strings.js`: interface texts in English and Spanish
- `src/data/contact.js`: WhatsApp number and social links
- `scripts/prerender.js`: writes `dist/index.html` and `dist/es/index.html`, including the Spanish meta tags
- `public/`: images, CVs, `og-image.jpg` (share card), `robots.txt`, `sitemap.xml`

## Theme

Dark by default. The toggle in the header sets `data-theme="light"` on `<html>` and remembers the choice in `localStorage`; light-theme styles are the `:root[data-theme="light"]` rules in `src/index.css`.
