# Anten Manuuel — Portfolio

**Live site:** https://antenmanuuel.github.io

> The portfolio now lives in [antenmanuuel.github.io](https://github.com/antenmanuuel/antenmanuuel.github.io). This repo only redirects the old address, https://antenmanuuel-portfolio.vercel.app, to the live site (see `vercel.json`).

Personal portfolio of Anten Manuuel, a software engineer (ex-Walgreens) and M.S. student at Illinois Tech, seeking summer 2027 internships and co-ops anywhere in the US (open to relocating).

![Preview of the portfolio](public/og-image.png)

## Highlights

- **Experience as an L ride.** On large screens, a 3D CTA train rides an elevated line beside the job cards and stops at the station of the job you are reading. Smaller screens get a 2D route map.
- **Light and dark themes,** following the system setting until you choose one.
- **Fast first load.** three.js loads only on large screens when the ride comes near, pauses off screen, and respects `prefers-reduced-motion`.

## Tech

React 18, TypeScript, Vite, Tailwind CSS and three.js. The 3D scenery is built in code from simple shapes, with no model files.

## Run it

```bash
npm ci
npm run dev      # http://localhost:8080
npm run build    # production build in dist/
```

## Where things live

- `src/data/portfolio.ts`: all the content (profile, projects, experience, education, skills).
- `src/components/`: one component per page section.
- `src/components/ExperienceRide3D.tsx` and `src/lib/stage3d.ts`: the 3D experience ride and the shared three.js setup.
- `src/index.css`: colors (light and dark) and shared styles.
