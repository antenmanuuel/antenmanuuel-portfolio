import { navItems, profile } from "@/data/portfolio";

const [first, last] = profile.name.split(" ");

const elsewhere = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Resume (PDF)", href: profile.resume },
];

const columnLink = "inline-block py-1 text-white/75 transition-colors hover:text-white";

/* A closing sign-off: who I am and what I'm after, the page's sections, and where else to find me. */
const Footer = () => (
  <footer className="bg-navy text-white">
    <div className="wrap grid grid-cols-2 gap-x-8 gap-y-12 py-16 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)] md:py-20">
      <div className="col-span-2 md:col-span-1">
        <p className="font-serif text-4xl font-black leading-none md:text-5xl">
          {first} <em className="font-bold text-coral">{last}</em>
        </p>
        <p className="mt-5 max-w-md leading-relaxed text-white/75">
          Software engineer building backend, full-stack and AI/ML systems. Seeking summer 2027 internships and co-ops
          anywhere in the US.
        </p>
        <a
          href={profile.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="button mt-7 bg-coral text-navy hover:bg-white"
        >
          View resume
        </a>
      </div>

      <nav aria-label="Footer">
        <p className="eyebrow text-[11px] text-coral">On this page</p>
        <ul className="mt-4 space-y-1">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className={columnLink}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div>
        <p className="eyebrow text-[11px] text-coral">Elsewhere</p>
        <ul className="mt-4 space-y-1">
          {elsewhere.map((item) => (
            <li key={item.label}>
              <a href={item.href} target="_blank" rel="noopener noreferrer" className={columnLink}>
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${profile.email}`} className={columnLink}>
              Email
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div className="border-t border-white/15">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-6 text-sm text-white/60">
        <p>
          © {new Date().getFullYear()} {profile.name}. Designed and built with React, TypeScript and Tailwind CSS.{" "}
          <a
            href={profile.source}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-white"
          >
            Source on GitHub
          </a>
        </p>
        <a href="#top" className="underline underline-offset-4 hover:text-white">
          Back to top
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
