(() => {
  const themes = ['light', 'auto', 'dark'];
  const themeClasses = themes.map((theme) => `theme-${theme}`);
  const root = document.documentElement;
  let currentTheme = 'auto';

  try {
    const savedTheme = localStorage.getItem('theme');
    if (themes.includes(savedTheme)) {
      currentTheme = savedTheme;
    }
  } catch {
    // The automatic theme is also available when storage is disabled.
  }

  function applyTheme(theme) {
    root.classList.remove(...themeClasses);
    root.classList.add(`theme-${theme}`);
  }

  applyTheme(currentTheme);

  document.addEventListener('DOMContentLoaded', () => {
    const menu = document.querySelector('.header__theme-menu');
    const buttons = new Map(
      themes.map((theme) => [
        theme,
        menu.querySelector(`.header__theme-menu-button_type_${theme}`),
      ]),
    );

    function updateButtons() {
      for (const [theme, button] of buttons) {
        const active = theme === currentTheme;
        button.disabled = active;
        button.classList.toggle('header__theme-menu-button_active', active);
        button.setAttribute('aria-pressed', String(active));
      }
    }

    updateButtons();

    for (const [theme, button] of buttons) {
      button.addEventListener('click', () => {
        currentTheme = theme;
        applyTheme(theme);
        updateButtons();

        try {
          localStorage.setItem('theme', theme);
        } catch {
          // The selected theme remains active for the current page.
        }
      });
    }
  });
})();
