(() => {
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const root = document.documentElement;
  let preference;

  try {
    preference = window.localStorage.getItem("theme");
  } catch {
    // Use the system theme when storage is unavailable.
  }

  function applyTheme() {
    const dark = preference === "dark" ||
      (preference !== "light" && systemTheme.matches);
    root.classList.toggle("dark", dark);
    root.classList.toggle("light", !dark);
    root.style.colorScheme = dark ? "dark" : "light";
  }

  applyTheme();
  systemTheme.addEventListener("change", applyTheme);
  window.addEventListener("storage", (event) => {
    if (event.key === "theme" || event.key === null) {
      preference = event.newValue;
      applyTheme();
    }
  });

  window.addEventListener("keydown", (event) => {
    if (event.key !== "d" && event.key !== "D") return;
    if (event.defaultPrevented || event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;

    const target = event.target;
    if (target instanceof HTMLElement &&
      (target.isContentEditable || target.matches("input, textarea, select"))) return;

    preference = root.classList.contains("dark") ? "light" : "dark";
    applyTheme();
    try {
      window.localStorage.setItem("theme", preference);
    } catch {
      // Keep the selected theme for the current page.
    }
  });
})();
