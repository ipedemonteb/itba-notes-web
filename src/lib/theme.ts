export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

export function toggleTheme(): void {
  const next: Theme = document.documentElement.classList.contains("dark")
    ? "light"
    : "dark";
  document.documentElement.classList.toggle("dark", next === "dark");
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // Storage can be blocked; the theme still changes for this page.
  }
}
