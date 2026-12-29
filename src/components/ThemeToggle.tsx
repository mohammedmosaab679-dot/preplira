import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { SETTINGS_EVENT, changeSettings } from "@/lib/site-settings";
export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const read = () => setDark(document.documentElement.classList.contains("dark"));
    read();
    window.addEventListener(SETTINGS_EVENT, read);
    return () => window.removeEventListener(SETTINGS_EVENT, read);
  }, []);
  return (
    <button
      type="button"
      onClick={() => changeSettings({ theme: dark ? "light" : "dark" })}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={dark}
      className="grid size-9 place-items-center rounded-full border border-line hover:bg-butter/15"
    >
      {dark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
