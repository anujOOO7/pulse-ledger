import { useThemeStore } from "../../store/themeStore";

export const ThemeToggle = () => {
  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);

  return (
    <button
      aria-label="Toggle theme"
      onClick={toggleTheme}
      className="flex h-8 w-8 items-center justify-center rounded-lg text-base text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 dark:text-white/40 dark:hover:bg-white/10 dark:hover:text-white/70"
    >
      {theme === "light" ? "🌙" : "☀️"}
    </button>
  );
};
