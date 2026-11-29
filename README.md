# Sara Jendade — Portfolio

A luxury dark-editorial, multi-page portfolio built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, GSAP/ScrollTrigger and Lenis.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173. Other commands:


or https://portofiosj.netlify.app/


```bash
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
npm run typecheck  # TypeScript only
```

## The four routes

| Route       | Page                                             |
| ----------- | ------------------------------------------------ |
| `/`         | Home — hero, featured work, marquee, contact CTA |
| `/projects` | Full project archive with Design/Web filters     |
| `/about`    | Story timeline, process, tools, education        |
| `/contact`  | Contact form and social links                    |

Routing is handled by React Router with lazy-loaded pages. A burgundy curtain wipe and `AnimatePresence` transition connect the routes, and scroll position resets on every navigation.

## Editing content

**All editable content lives in [`src/data.ts`](src/data.ts).** You should not need to touch the page components for normal updates.

- `site` — name, monogram, role, tagline, status badge, location, email, GitHub, LinkedIn, bios, signature and education.
- `projects` — the full project archive. Set `featured: true` on up to three projects to show them on the home page. Each project has a `category` (`Design` or `Web`), `categoryLabel`, `description`, `tags`, `repo` URL and a CSS-generated `preview` (colours, glyph and pattern) — no image files needed.
- `tools` — the tool grid. `icon` selects a Lucide icon by name; `gradient` is a Tailwind gradient class pair.
- `storySteps` — the About timeline. The `text` values concatenated form the full story paragraph.
- `processSteps` — the five numbered process steps.
- `marqueeKeywords` — the scrolling keyword strip.
- `navLinks` — navigation labels and paths.
- `seo` — title and description for each route. Page-level Open Graph and canonical tags are generated from these values; the fallback tags and `siteUrl` also live in `data.ts`.

Theme colours, fonts and keyframes are in `tailwind.config.js`; global styles are in `src/index.css`.

> The contact form has no backend: it validates input, plays a success animation and opens a `mailto:` link pre-filled with the visitor's message. Set `site.email` in `data.ts` to change the destination.

## Motion and accessibility

- `prefers-reduced-motion` disables Lenis smooth scrolling, the intro loader, page curtains, parallax, counters, GSAP reveals and decorative loops.
- Semantic landmarks, a skip link, labelled form fields with inline errors, `aria-current` navigation, visible focus rings and descriptive link labels are included.
- External links use `target="_blank"` with `rel="noopener noreferrer"`.
- The custom cursor only activates on fine-pointer devices.

## Deploy

### Vercel

Import the repository and keep the default Vite settings (`npm run build`, output `dist`). The included [`vercel.json`](vercel.json) rewrites all paths to `index.html` so direct visits and refreshes on `/projects`, `/about` and `/contact` work.

### Netlify

Set the build command to `npm run build` and publish directory to `dist` (both are already in [`netlify.toml`](netlify.toml)). The SPA rewrite is provided in both `netlify.toml` and [`public/_redirects`](public/_redirects).

### Static hosts

For any other host, configure a fallback rule serving `index.html` for unknown paths. Without it, refreshing a sub-route returns a 404.

## Favicon and social preview

`public/favicon.svg` is the SJ monogram used as the browser icon. `public/og-preview.svg` is the Open Graph image. Replace these SVGs in `public/` to change them.
