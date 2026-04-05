import { create } from "zustand";

type Theme = "light" | "dark";

type ThemeStore = {
  theme: Theme;
  hydrateTheme: () => void;
  toggleTheme: () => void;
};

const storageKey = "pulse-ledger-theme";

const applyTheme = (theme: Theme) => {
  document.documentElement.classList.toggle("dark", theme === "dark");
};

export const useThemeStore = create<ThemeStore>((set, get) => ({
  theme: "light",
  hydrateTheme: () => {
    const saved = window.localStorage.getItem(storageKey) as Theme | null;
    const nextTheme = saved ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    applyTheme(nextTheme);
    set({ theme: nextTheme });
  },
  toggleTheme: () => {
    const nextTheme = get().theme === "light" ? "dark" : "light";
    window.localStorage.setItem(storageKey, nextTheme);
    applyTheme(nextTheme);
    set({ theme: nextTheme });
  }
}));

