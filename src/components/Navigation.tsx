import { useEffect, useRef, useState } from "react";
import { navItems, profile } from "@/data/portfolio";

const Navigation = () => {
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState("");
  const [bar, setBar] = useState({ left: 0, width: 0 });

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
      if (link) setBar({ left: link.offsetLeft, width: link.offsetWidth });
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
    <header className="sticky top-0 z-20 bg-navy text-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 py-2 md:min-h-[4.5rem] md:py-4">
        <a href="#top" className="py-2 text-lg font-bold">
          {profile.name}
        </a>
        <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="light-link md:order-last">
          Resume
        </a>
        <nav
          ref={nav}
          aria-label="Main"
          className="relative flex w-full gap-x-3 text-[15px] max-md:justify-between md:ml-auto md:w-auto md:gap-x-8 md:text-base"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "true" : undefined}
              className="py-2 transition-colors hover:text-coral"
            >
              {item.label}
            </a>
          ))}
          <span
            aria-hidden="true"
            className="absolute bottom-0.5 left-0 h-[3px] origin-left bg-coral transition-[transform,width,opacity] duration-300"
            style={{ width: bar.width, transform: `translateX(${bar.left}px)`, opacity: active ? 1 : 0 }}
          />
        </nav>
      </div>
    </header>
  );
};

export default Navigation;
