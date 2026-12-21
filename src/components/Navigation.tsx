import { useEffect, useRef, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import { navItems, profile } from "@/data/portfolio";

const Navigation = () => {
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState("");
  const [bar, setBar] = useState({ left: 0, top: 0, width: 0 });

  // The active section is the last one whose top has passed 40% of the screen.
  useEffect(() => {
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = navItems.filter(
        ({ href }) => document.querySelector(href)!.getBoundingClientRect().top <= window.innerHeight * 0.4,
      );
      const current = (atEnd ? navItems : passed).slice(-1)[0]?.href ?? "";
      setActive(current);
      const link = nav.current?.querySelector<HTMLElement>(`a[href="${current}"]`);
      // On small screens the links wrap onto two rows, so the underline follows the row too.
      if (link) setBar({ left: link.offsetLeft, top: link.offsetTop + link.offsetHeight - 12, width: link.offsetWidth });
    };
    update();
    document.fonts.ready.then(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header className="sticky top-3 z-20 px-3 md:top-4">
      {/*
        A floating pill: monogram, section links, then the resume.
        On small screens the monogram and resume share the top row and the links sit below.
      */}
      <div className="mx-auto flex max-w-full flex-wrap items-stretch justify-between rounded-3xl border border-clay/25 bg-background/90 shadow-[0_6px_32px_hsl(var(--shadow)/0.14)] backdrop-blur md:w-fit md:flex-nowrap md:rounded-full">
        <a
          href="#top"
          className="flex items-center px-5 py-2 font-serif text-lg font-black italic md:border-r md:border-clay/20 md:px-6 md:py-0"
        >
          AM<span className="sr-only"> ({profile.name}), back to top</span>
        </a>
        <nav
          ref={nav}
          aria-label="Main"
          className="relative order-last flex w-full flex-wrap items-center justify-center gap-x-5 border-t border-clay/20 px-4 text-[11px] font-semibold uppercase tracking-[0.1em] md:order-none md:w-auto md:flex-nowrap md:gap-x-7 md:border-t-0 md:px-6 md:text-xs md:tracking-[0.12em]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "true" : undefined}
              className="whitespace-nowrap py-3 transition-colors hover:text-clay md:py-4 aria-[current]:text-clay"
            >
              {item.label}
            </a>
          ))}
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 h-0.5 origin-left bg-clay transition-[transform,width,opacity] duration-300"
            style={{ width: bar.width, transform: `translate(${bar.left}px, ${bar.top}px)`, opacity: active ? 1 : 0 }}
          />
        </nav>
        <div className="flex items-stretch md:border-l md:border-clay/20 md:pl-1">
          <ThemeToggle />
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="m-1.5 flex items-center whitespace-nowrap rounded-full bg-navy px-4 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-primary dark:bg-coral dark:text-navy dark:hover:bg-ink md:px-5 md:text-xs"
          >
            Resume
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
