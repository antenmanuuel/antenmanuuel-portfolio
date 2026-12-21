import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

/* Switches between light and dark. The first visit follows the system setting. */
const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className="flex w-10 items-center justify-center rounded-full transition-colors hover:text-clay md:w-11"
    >
      {dark ? <Sun aria-hidden="true" className="h-[18px] w-[18px]" /> : <Moon aria-hidden="true" className="h-[18px] w-[18px]" />}
    </button>
  );
};

export default ThemeToggle;
