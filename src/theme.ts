type Theme = "light" | "dark";

const current = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

function syncThemeColor() {
  const bg = getComputedStyle(document.documentElement).getPropertyValue("--page").trim();
  if (bg) document.querySelector('meta[name="theme-color"]')?.setAttribute("content", bg);
}

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("fk-theme", theme); } catch {}
  syncThemeColor();
}

export function initTheme() {
  syncThemeColor();
  const btn = document.getElementById("theme-toggle");
  btn?.addEventListener("click", () => {
    const next: Theme = current() === "dark" ? "light" : "dark";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Révélation circulaire depuis le bouton quand le navigateur le permet
    if (document.startViewTransition && !reduce) {
      const r = btn.getBoundingClientRect();
      const root = document.documentElement.style;
      root.setProperty("--vt-x", `${r.left + r.width / 2}px`);
      root.setProperty("--vt-y", `${r.top + r.height / 2}px`);
      document.startViewTransition(() => apply(next));
    } else {
      apply(next);
    }
  });
}
