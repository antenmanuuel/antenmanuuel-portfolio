import { profile } from "@/data/portfolio";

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
    <rect x="1045" y="140" width="45" height="50" />
    <rect x="1100" y="80" width="40" height="110" />
    <rect x="1150" y="155" width="35" height="35" />

    <path d="M0 190h1200" />
    <text x="250" y="206" textAnchor="middle" fill="currentColor" stroke="none" fontSize="11" letterSpacing="3">
      NEW YORK
    </text>
    <text x="960" y="206" textAnchor="middle" fill="currentColor" stroke="none" fontSize="11" letterSpacing="3">
      CHICAGO
    </text>
  </svg>
);

const Footer = () => (
  <footer>
    <div className="bg-parchment pt-4 text-navy/50">
      <div className="mx-auto max-w-[90rem] px-3">
        <Skyline />
      </div>
    </div>
    <div className="bg-navy text-white/75">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-6 text-sm">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="font-serif italic">From New York to Chicago · open to relocating</p>
        <a href="#top" className="underline underline-offset-4 hover:text-white">
          Back to top
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
