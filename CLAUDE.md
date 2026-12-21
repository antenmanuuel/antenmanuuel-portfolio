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

- The site is light only (`forcedTheme="light"` in `App.tsx`). `ThemeToggle.tsx` and `src/App.css` are unused.
- Colors are HSL CSS variables in `src/index.css`, mapped to Tailwind names in `tailwind.config.ts`. Use tokens such as `text-primary` and `bg-navy`.
- The look is editorial, inspired by rithika-sr.github.io: cream and parchment backgrounds, Playfair Display (`font-serif`) headings with an italic accent word, Schibsted Grotesk body text, a floating pill nav, and pill chips. Navy, blue and coral come from the portrait; `clay` is a deeper coral for accent text on cream. Fonts load in `index.html`.
- `.backdrop` on the page wrapper tiles `public/images/chicago-doodles.svg`, faint Chicago line drawings (the L, Navy Pier wheel, Cloud Gate, Willis Tower, the Water Tower, flag stars). It shows through cream sections only, so don't give those sections a solid background. It is static.
- Every section opens with `SectionTitle` (eyebrow label, title, italic accent). Shared classes in `src/index.css`: `wrap`, `eyebrow`, `heading`, `accent`, `link`, `button` (with `button-solid` or `button-outline`), `chip` and `card`.
- Keep the page personal (portrait, story, photos, clubs) and colorful. Motion stays quiet: the portrait entrance, the active-section underline in `Navigation.tsx`, soft fade-ins and hover effects. The hero's skills strip is deliberately static, not a moving ticker. The owner rejected an interactive graph and an animated demo. Avoid glows, emoji icons and rounded card grids.
- `.reveal` (scroll-in), `.rise` (page load), `.tile` (project hover), `.entry` (experience hover) and `.note` (the tilted, pinned skill notes on the `.board`) are in `src/index.css`. All motion must respect `prefers-reduced-motion`.
- Projects use the same tile format, by the owner's choice. The owner asked for the preview images on AI Flooring Platform and BERT Attention Visualizer, and the demo video on AI Flooring Platform.
- The owner is seeking summer 2027 internships and co-ops in the US, not full-time roles.
- `src/components/ui/` is generated shadcn/ui code that the page sections don't use. `@/` aliases `src/`.
