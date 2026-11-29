# Meera Verma Studio: Landing Page

A fast, mobile-first, single-page React site for Meera Verma Studio's "Make Room for What Comes Next" campaign. It replaces the legacy marketing page with semantic HTML5, accessible navigation and a modular component structure that is ready for a future registration flow.

- **Live preview:** https://meera-verma-landing.vercel.app
- **Repository:** https://github.com/r0c0y/meera-verma-landing

## Tech stack

| Package                        | Version     | Role                                                                             |
| ------------------------------ | ----------- | -------------------------------------------------------------------------------- |
| React, React DOM               | 18.3        | UI as functional components                                                      |
| Vite                           | 5.4         | Dev server and production build                                                  |
| Tailwind CSS                   | 3.4         | Styling through design tokens and utilities (with PostCSS 8 and Autoprefixer 10) |
| ESLint                         | 9           | Linting: React, Hooks and jsx-a11y rules; inline `style` props are forbidden     |
| Vitest, Testing Library, jsdom | 3.2, 16, 29 | Component and page tests                                                         |
| Prettier                       | 3           | Formatting                                                                       |

There are no runtime dependencies besides React. No router, UI kit, icon library, analytics or backend.

## Getting started

Prerequisites: Node.js 18 or newer and npm.

```bash
npm ci          # install the exact versions from package-lock.json
npm run dev     # http://127.0.0.1:5173
```

## Scripts

| Command                | What it does                                                          |
| ---------------------- | --------------------------------------------------------------------- |
| `npm run dev`          | Start the Vite dev server                                             |
| `npm run build`        | Production build into `dist/`                                         |
| `npm run preview`      | Serve the production build on http://127.0.0.1:4173                   |
| `npm run lint`         | ESLint with zero warnings allowed                                     |
| `npm test`             | Run the Vitest suite once                                             |
| `npm run check:layout` | Responsive check in real Chrome against a running preview (see below) |
| `npm run format`       | Format the project with Prettier                                      |

## Project structure

```
index.html                  Document shell: lang, meta description, theme colour, favicon
public/favicon.svg
src/
  main.jsx                  Mounts <App /> in React StrictMode
  App.jsx                   Page order: Header, main (sections), Footer
  index.css                 Tailwind layers, base font, focus ring, reduced motion
  content/site.js           All approved copy and section ids (single source of truth)
  assets/                   Supplied brand logo and hero illustration (SVG)
  lib/cx.js                 Tiny class-name joiner
  components/
    Header.jsx  Hero.jsx  Features.jsx  Services.jsx
    Process.jsx  Contact.jsx  Privacy.jsx  Footer.jsx
    layout/Container.jsx  layout/Section.jsx
    ui/Button.jsx  ui/Card.jsx  ui/CardGrid.jsx  ui/Logo.jsx  ui/MenuIcon.jsx
tests/                      Vitest specs
scripts/check-layout.mjs    Headless Chrome layout check
```

## Components

| Component          | Renders                                                                                                                                                                                                                                                                        |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Header`           | `<header>` with a skip link, logo home link and the primary `<nav>`. Inline from 1024px; below that a menu button toggles the nav as a panel using `useState`, with `aria-expanded` and `aria-controls`. Escape or choosing a link closes it, and focus returns to the button. |
| `Hero`             | `section#home` with the page's only `<h1>`, the campaign copy, the "Start a conversation" and "Explore our approach" anchor CTAs, and the supplied illustration.                                                                                                               |
| `Features`         | `section#approach`: the three numbered benefits.                                                                                                                                                                                                                               |
| `Services`         | `section#services`: the three services.                                                                                                                                                                                                                                        |
| `Process`          | `section#process`: the three steps as an ordered list.                                                                                                                                                                                                                         |
| `Contact`          | `section#contact`: the closing call to action with a `mailto:` enquiry link.                                                                                                                                                                                                   |
| `Privacy`          | `section#privacy`: a short notice that the page collects no personal information.                                                                                                                                                                                              |
| `Footer`           | `<footer>` with the wordmark, copyright and secondary links.                                                                                                                                                                                                                   |
| `Section`          | Shared wrapper: `<section id aria-labelledby>` with its `<h2>`, in light or dark (ink panel) tone.                                                                                                                                                                             |
| `Container`        | Centres content at the 1296px design width with fluid gutters.                                                                                                                                                                                                                 |
| `Card`, `CardGrid` | Shared list cards (white or sage, optional step badge) in a 1 to 3 column grid.                                                                                                                                                                                                |
| `Button`           | Every CTA as an `<a>`, in `primary`, `accent` or `text` style.                                                                                                                                                                                                                 |
| `Logo`, `MenuIcon` | The supplied wordmark (eager in the header, lazy in the footer) and the menu icon.                                                                                                                                                                                             |

Each component file starts with a short comment describing what it renders and its props.

## Editing content

All copy lives in `src/content/site.js`. Change text there and every section updates; no markup changes are needed. Lists (benefits, services, steps, nav and footer links) are arrays, so items can be added or removed in one place. A future registration section is one new component plus one new entry in `sectionIds`.

## Design system

Tokens live in `tailwind.config.js`:

- **Colours:** ink `#122D32`, lime `#D8EF80`, sage `#E9F2E8`, canvas `#F7F9F5`, copy `#426460`, plus muted, teal, link, line and focus shades read from the reference designs. All text pairs meet WCAG AA contrast.
- **Type:** Arial / system sans-serif. Headings 800, body 400. Sizes scale fluidly with `clamp()` between the 390px and 1440px reference widths (for example, the h1 goes from 34px to 61px).
- **Layout:** mobile-first. 18px side gutters on phones and a 1296px content width on desktop. Desktop navigation and the two-column hero start at 1024px, and card grids switch to three columns at 768px. No fixed-width containers.

## Accessibility

- Semantic landmarks: `header`, `nav` (primary and footer), `main`, `section` (each labelled by its heading), `footer`.
- One `<h1>`, then `<h2>` and `<h3>` in order.
- A skip link, a keyboard-operable menu, and a visible 3px focus outline on every interactive element (lime on the dark contact panel).
- Meaningful alt text on the logo and illustration, `width` and `height` on every image, and smooth scrolling disabled under `prefers-reduced-motion`.

## Performance

- Lighthouse (mobile, live site): Performance 100, Accessibility 100, Best Practices 100, SEO 100; LCP 1.1 s, CLS 0.
- Production bundle: about 50 KB of gzipped JS (almost all of it React) and about 3.5 KB of gzipped CSS. Tailwind strips unused styles.
- Images are the supplied SVGs (0.5 KB logo, 1.9 KB illustration), served as separate cacheable files. The footer logo uses `loading="lazy"`.
- No web fonts, so no font download blocks rendering.

## Quality checks

```bash
npm run lint && npm test && npm run build
npm run preview &          # then, in another terminal:
npm run check:layout       # writes qa/screenshots/*.png and qa/rendered.html
```

- **Tests** cover the semantic landmarks, a single h1, heading order, every approved string, every in-page anchor resolving to a section, the exact `mailto:` link, alt text and lazy loading, the absence of inline styles, and the mobile menu's mouse, Enter, Space and Escape behaviour.
- **`check:layout`** launches the installed Google Chrome headless and drives it over the DevTools protocol. At 320, 375, 390, 768 and 1440px it confirms there is no horizontal overflow (with the mobile menu open, too) and saves full-page screenshots. Set `CHROME_PATH` if Chrome is installed elsewhere.
- **HTML validation:** run the official W3C Nu validator on the rendered DOM, for example `java -jar vnu.jar qa/rendered.html` (vnu.jar from the `vnu-jar` npm package).

## Deployment (Vercel)

The site is a static Vite build, so any static host works.

```bash
npm i -g vercel
vercel login
vercel --prod      # Vercel detects Vite: build command `npm run build`, output `dist`
```

Netlify works the same way: build command `npm run build`, publish directory `dist`.

## Notes

- **Dependencies:** `npm audit --omit=dev` reports 0 vulnerabilities, so nothing that ships to visitors is affected. The remaining advisories are in development tooling only: esbuild inside the Vite 5 dev server and Vitest internals. Fixing them requires Vite 6 or later, while the supplied starter specifies Vite 5. The dev server is bound to 127.0.0.1, which mitigates the esbuild dev-server advisory.
- **Copy:** every string comes verbatim from the approved content specification. Service and step descriptions render as their own sentences, so their first letter is capitalised.

- The enquiry address `hello@example.com` is a placeholder from the brief and is implemented only as a `mailto:` link. The page makes no claim about response times or a monitored inbox.
- No backend, form submission, cookies or analytics are included.
