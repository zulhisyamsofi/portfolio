(() => {
  const storageKey = 'portfolio-theme';
  const deviceTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let toggle;
  let preference = readPreference();

  function readPreference() {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // The control still works for the current page if storage is blocked.
    }
    return null;
  }

  function applyTheme() {
    const theme = preference ?? (deviceTheme.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    themeColor?.setAttribute('content', theme === 'dark' ? '#080b10' : '#f2f6f4');
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(theme === 'dark'));
      toggle.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    }
  }

  // Apply the saved theme before the stylesheets render the page.
  applyTheme();
  deviceTheme.addEventListener('change', applyTheme);
  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) {
      preference = readPreference();
      applyTheme();
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;
    applyTheme();
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // Keep the current choice in memory when storage is unavailable.
      }
      applyTheme();
    });
  });
})();
