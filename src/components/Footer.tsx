import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";

// three.js is loaded only when the footer comes near, so it never slows the first screen.
const CitiesSkyline3D = lazy(() => import("@/components/CitiesSkyline3D"));

/* One Marina City "corncob" tower: a rounded top and rows of scalloped balconies. */
const marinaTower = (x: number) => {
  const rows = Array.from({ length: 9 }, (_, i) => `M${x} ${110 + i * 9}q5 4 10 0q5 4 10 0`).join("");
  return `M${x} 190V102q10 -12 20 0V190${rows}`;
};

/* Line drawing of the move: New York on the left, a flight across, Chicago on the right. */
const Skyline = () => (
  <svg
    viewBox="0 0 1200 210"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinejoin="round"
    aria-hidden="true"
    className="block h-auto w-full"
  >
    {/* New York */}
    <rect x="30" y="150" width="40" height="40" />
    <rect x="80" y="120" width="35" height="70" />
    <path d="M130 190V110h60v80M140 110V80h40v30M150 80V60h20v20M160 60V18" />
    <rect x="205" y="135" width="45" height="55" />
    <path d="M265 190V100h36v90M265 100q18-44 36 0M283 78V40" />
    <rect x="315" y="140" width="40" height="50" />
    <path d="M370 190V90l10-20h20l10 20v100M390 70V22" />
    <rect x="425" y="150" width="45" height="40" />

    {/* The flight between them */}
    <path d="M480 150Q600 30 720 140" strokeDasharray="5 7" opacity="0.6" />
    <path d="M592 84l20-6-4 4 10 2-2 3-10-1-6 6h-3l3-6-8-2z" fill="currentColor" stroke="none" />

    {/* Chicago */}
    <rect x="740" y="150" width="40" height="40" />
    <path d="M790 190V70h70v120M800 70V50h50v20M810 50V35h30v15M815 35V4M835 35V4" />
    <rect x="870" y="130" width="40" height="60" />
    <path d="M925 190l7-130h36l7 130M932 60l39 65M968 60l-39 65M940 60V18M960 60V18" />
    <path d="M990 190v-80h40v80M995 110V85h30v25M1002 85V65h16v20M1010 65V32" />
    <path d={marinaTower(1047) + marinaTower(1070)} />
    <rect x="1100" y="80" width="40" height="110" />
    <rect x="1150" y="155" width="35" height="35" />

    <path d="M0 190h1200" />
    <text x="250" y="206" textAnchor="middle" fill="currentColor" stroke="none" fontSize="11" letterSpacing="3">
      NEW YORK · 40.71° N, 74.01° W
    </text>
    <text x="960" y="206" textAnchor="middle" fill="currentColor" stroke="none" fontSize="11" letterSpacing="3">
      CHICAGO · 41.88° N, 87.63° W
    </text>
  </svg>
);

const Footer = () => {
  const area = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          watch.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    if (area.current) watch.observe(area.current);
    return () => watch.disconnect();
  }, []);

  // The line drawing shows until the 3D model loads, and stays if WebGL is unavailable.
  const lineArt = (
    <div className="flex h-full items-end">
      <Skyline />
    </div>
  );

  return (
    <footer>
      <div className="bg-parchment pt-4 text-ink/50">
        <div ref={area} className="mx-auto h-[300px] max-w-[90rem] px-3 sm:h-[380px] md:h-[460px]">
          {near ? (
            <Suspense fallback={lineArt}>
              <CitiesSkyline3D fallback={lineArt} />
            </Suspense>
          ) : (
            lineArt
          )}
        </div>
        <p className="wrap flex flex-wrap justify-between gap-x-6 gap-y-1 pb-3 text-[11px] uppercase tracking-[0.25em]">
          <span>New York · 40.71° N, 74.01° W</span>
          <span className="hidden [@media(pointer:fine)]:inline">Drag to look around</span>
          <span>Chicago · 41.88° N, 87.63° W</span>
        </p>
      </div>
      <div className="bg-navy text-white/75">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-6 text-sm">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="font-serif italic">From New York to Chicago · open to relocating anywhere in the US</p>
          <a href="#top" className="underline underline-offset-4 hover:text-white">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
