# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm ci               # install (use npm; bun.lockb is stale, package-lock.json is the maintained lockfile)
npm run dev          # Vite dev server on port 8080
npm run build        # production build to dist/ (does not type-check)
npm run preview      # serve the production build
npm run lint         # ESLint over the whole repo
npx eslint src/components/Hero.tsx      # lint one file
npx tsc -p tsconfig.app.json            # type-check (noEmit is set in the config)
```

There is no test framework.

Known baseline failure, not caused by your change: `npm run lint` exits 1 with 4 errors, in `tailwind.config.ts` and the generated `ui/` files `command.tsx`, `input.tsx` and `textarea.tsx`.

## Architecture

Single-page personal portfolio: Vite, React 18, TypeScript (non-strict), Tailwind 3 and shadcn/ui, originally scaffolded with Lovable/GPT Engineer. It is purely static, with no backend, env vars or data fetching. `App.tsx` sets up the providers and the only route, `/`, which renders `src/pages/Index.tsx`. That page stacks the section components in order.

**All content lives in `src/data/portfolio.ts`** (profile links, nav items, projects, experience, education, skills). Components in `src/components/` only handle layout, except for the prose in `Hero.tsx`, `About.tsx` and `Contact.tsx`.

- `navItems` hrefs must match the section `id`s in the components.
- Each project tile links to its GitHub repo. Each fills a row; one without a preview is only as tall as its text. A `preview` image (in `public/images/`) shows beside the text; if there is also a `demo` video (in `public/videos/`), the preview opens it in a dialog (`DemoVideo.tsx`). There are no live demo links.
- The resume is served from `public/Anten_Manuuel_Resume.pdf`. When it is replaced, update `portfolio.ts` to match.
- Images live in `public/images/` and are referenced as `/images/...`.

## Styling

- Light and dark themes: `ThemeToggle.tsx` in the nav switches them through next-themes (`App.tsx`), and the first visit follows the system setting. A script in `index.html` applies the theme before first paint. Dark values are under `.dark` in `src/index.css`; check any new color in both themes. Use `text-ink` for strong text (navy in light, cream in dark): `navy` is a surface color and stays dark in both. Shadows use `--shadow`. `src/App.css` is unused.
- Colors are HSL CSS variables in `src/index.css`, mapped to Tailwind names in `tailwind.config.ts`. Use tokens such as `text-primary` and `bg-navy`.
- The look is editorial, inspired by rithika-sr.github.io: cream and parchment backgrounds, Playfair Display (`font-serif`) headings with an italic accent word, Schibsted Grotesk body text, a floating pill nav, and pill chips. Navy, blue and coral come from the portrait; `clay` is a deeper coral for accent text on cream. Fonts load in `index.html`.
- Chicago appears only where it tells the owner's story (the move from New York, the jobs as train stations), never as decoration. The owner had the Chicago flag sticker, flag stars, flag stripes and a tiled backdrop of Chicago landmarks removed because they made the site read as Chicago-only; don't add them back. Section labels open with a plain short rule. Below `lg`, Experience is drawn as a 2D route map in `bg-cta` blue with stations; the footer skyline has each city's coordinates. The tab icon is the italic Playfair "AM" monogram from the nav, cream on navy (`public/favicon-32.png`, `favicon-192.png`, `apple-touch-icon.png`, rendered to PNG because an SVG icon cannot load the web font).
- 3D, which the owner asked for, uses plain three.js. `src/lib/stage3d.ts` holds the shared setup: renderer, theme-colored materials (repainted when the theme changes), a render loop that runs only while on screen, cleanup, and `makeKit` shape helpers. Scenery is built in code in `src/components/three/` (`chicago.ts`, `newYork.ts`), with no model files. Both scenes are lazy-loaded, so three.js stays out of the main bundle.
  - Footer: `CitiesSkyline3D.tsx` shows New York and Chicago with a plane flying between them. It loads when the footer comes within 600px; the `Skyline` line drawing shows while it loads and if WebGL fails. It can be dragged within limits; zoom and pan are off so it never captures page scroll, and touch screens get no drag.
  - Experience: on large screens `ExperienceRide3D.tsx` sits in a sticky panel. Each job is a station with a CTA-style sign, and the train moves to the station of the card at 45% of the screen (computed in `Experience.tsx`). Smaller screens keep the 2D route map; on large screens it is hidden so the two don't repeat each other.
  - Reduced motion stops the train and plane drift and makes the ride jump straight to each station.
- Every section opens with `SectionTitle` (eyebrow label, title, italic accent). Shared classes in `src/index.css`: `wrap`, `eyebrow`, `heading`, `accent`, `link`, `button` (with `button-solid` or `button-outline`), `chip` and `card`.
- Keep the page personal (portrait, story, photos, clubs) and colorful. Motion stays quiet: the portrait entrance, the active-section underline in `Navigation.tsx`, soft fade-ins and hover effects. The hero's skills strip is deliberately static, not a moving ticker. The owner rejected an interactive graph and an animated demo. Avoid glows, emoji icons and rounded card grids.
- `.reveal` (scroll-in), `.rise` (page load), `.tile` (project hover), `.entry` (experience hover) and `.note` (the tilted, pinned skill notes on the `.board`) are in `src/index.css`. All motion must respect `prefers-reduced-motion`.
- Projects use the same tile format, by the owner's choice. The owner asked for the preview images on AI Flooring Platform and BERT Attention Visualizer, and the demo video on AI Flooring Platform.
- The owner is seeking summer 2027 internships and co-ops anywhere in the US, not full-time roles, and is open to relocating. Copy should not tie them to Chicago: the Chicago design is their story, not a location limit. Experience opens with an open "Next stop" station (`nextStop` in `portfolio.ts`, first in both the 2D map and the 3D ride) saying they will go anywhere in the US. `index.html` carries JSON-LD for search; keep it in step with `portfolio.ts`, and only state what is true now (no current employer).
- `src/components/ui/` is generated shadcn/ui code that the page sections don't use. `@/` aliases `src/`.
