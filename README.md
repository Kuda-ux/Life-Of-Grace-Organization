# Life Of Grace Organization — Official Website

A premium, high-performance Next.js 14 website for a Zimbabwe-based humanitarian NGO.

- **Stack:** Next.js 14 (App Router) · React 18 · Tailwind CSS 3 · Framer Motion · Lucide Icons
- **Performance:** `next/image` optimization, lazy loading, minimal JS, AVIF/WebP, font `display: swap`
- **SEO:** Metadata, OG tags, sitemap.xml, robots.txt
- **A11y:** Semantic HTML, keyboard-navigable lightbox, ARIA labels, reduced-motion friendly

## Getting started

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Build & run production

```bash
npm run build
npm run start
```

## Project structure

```
app/                App Router pages (home, about, what-we-do, impact, get-involved, contact)
components/         Reusable UI (Navbar, Footer, Hero, Gallery, ContactForm, etc.)
lib/site.js         Central site config (addresses, phones, nav)
lib/images.js       Curated image URLs (replace with real photography when available)
public/logo.jpeg    Organization logo
```

## Customization

- **Content:** edit `lib/site.js` for contact details and navigation.
- **Colors:** edit `tailwind.config.js` — `brand.blue`, `brand.yellow`, `brand.red`.
- **Images:** swap URLs in `lib/images.js` with real community photography. Add any new remote host to `next.config.mjs` → `images.remotePatterns`.
- **Contact form:** currently opens the visitor's email client via `mailto:` (no backend required). To switch to a server endpoint, replace the `onSubmit` in `components/ContactForm.jsx` with a `fetch('/api/contact', ...)` call and add an API route at `app/api/contact/route.js`.

## Deployment

Deploy seamlessly to **Vercel** (recommended), Netlify, or any Node host:

```bash
npm run build
```

Set `site.url` in `lib/site.js` to your production domain (e.g. `https://www.lifeofgraceorg.org`).

## License

© Life Of Grace Organization. All rights reserved.
