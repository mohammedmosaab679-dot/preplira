import { useEffect, useState } from "react";

/** Display choices remembered on this device. SETTINGS_SCRIPT applies them before the first paint. */
export type SiteSettings = {
  theme: "system" | "light" | "dark";
  motion: "system" | "reduced";
  text: "normal" | "large" | "larger";
};

const KEYS = { theme: "sel:theme", motion: "preplira:motion", text: "preplira:text-size" } as const;
export const SETTINGS_EVENT = "preplira:settings-change";
const DEFAULTS: SiteSettings = { theme: "system", motion: "system", text: "normal" };

export const SETTINGS_SCRIPT = `try{var e=document.documentElement,t=localStorage.getItem('sel:theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);e.classList.toggle('dark',d);e.style.colorScheme=d?'dark':'light';e.classList.toggle('side-menu',localStorage.getItem('preplira:menu')==='side');e.classList.toggle('reduce-motion',localStorage.getItem('preplira:motion')==='reduced');var s=localStorage.getItem('preplira:text-size');if(s==='large'||s==='larger')e.dataset.text=s;}catch(e){}`;

const media = (query: string) =>
  typeof window.matchMedia === "function" && window.matchMedia(query).matches;

export function readSettings(): SiteSettings {
  try {
    const theme = localStorage.getItem(KEYS.theme);
    const text = localStorage.getItem(KEYS.text);
    return {
      theme: theme === "dark" || theme === "light" ? theme : "system",
      motion: localStorage.getItem(KEYS.motion) === "reduced" ? "reduced" : "system",
      text: text === "large" || text === "larger" ? text : "normal",
    };
  } catch {
    return DEFAULTS;
  }
}

function apply({ theme, motion, text }: SiteSettings) {
  const root = document.documentElement;
  const dark = theme === "dark" || (theme === "system" && media("(prefers-color-scheme: dark)"));
  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
  root.classList.toggle("reduce-motion", motion === "reduced");
  if (text === "normal") delete root.dataset["text"];
  else root.dataset["text"] = text;
}

export function changeSettings(change: Partial<SiteSettings>) {
  const next = { ...readSettings(), ...change };
  apply(next);
  try {
    for (const name of Object.keys(change) as (keyof SiteSettings)[])
      if (next[name] === DEFAULTS[name]) localStorage.removeItem(KEYS[name]);
      else localStorage.setItem(KEYS[name], next[name]);
  } catch {
    /* The choice still applies for this visit. */
  }
  window.dispatchEvent(new CustomEvent(SETTINGS_EVENT, { detail: next }));
}

export function useSiteSettings() {
  const [settings, setSettings] = useState(DEFAULTS);
  useEffect(() => {
    setSettings(readSettings());
    const update = (event: Event) => setSettings((event as CustomEvent<SiteSettings>).detail);
    window.addEventListener(SETTINGS_EVENT, update);
    return () => window.removeEventListener(SETTINGS_EVENT, update);
  }, []);
  return settings;
}

/** True when the student turned animation down here or on their device. */
export const prefersReducedMotion = () =>
  document.documentElement.classList.contains("reduce-motion") ||
  media("(prefers-reduced-motion: reduce)");

/** The scroll behavior for scripts: CSS cannot switch off a scroll that asks to be smooth. */
export const scrollMotion = (): ScrollBehavior => (prefersReducedMotion() ? "auto" : "smooth");
