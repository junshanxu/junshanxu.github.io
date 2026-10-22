export const THEME_STORAGE_KEY = 'resume-theme';
export const LANGUAGE_STORAGE_KEY = 'resume-language';

/** @param {string | null} storedTheme @param {boolean} systemDark */
export function resolveTheme(storedTheme, systemDark) {
  return storedTheme === 'light' || storedTheme === 'dark'
    ? storedTheme
    : systemDark ? 'dark' : 'light';
}

// Runs before hydration so a saved preference is applied before first paint.
export const themeInitScript = `
  (() => {
    let storedTheme = null;
    let storedLanguage = null;
    try {
      storedTheme = window.localStorage.getItem('${THEME_STORAGE_KEY}');
      storedLanguage = window.localStorage.getItem('${LANGUAGE_STORAGE_KEY}');
    } catch {}
    const theme = (${resolveTheme.toString()})(storedTheme, window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
    const browserLanguages = [navigator.language].concat(navigator.languages || []).map((value) => value.toLowerCase());
    let systemLanguage = 'en';
    for (const locale of browserLanguages) {
      if (locale.indexOf('zh') === 0) {
        systemLanguage = 'zh-CN';
        break;
      }
      if (locale.indexOf('en') === 0) {
        systemLanguage = 'en';
        break;
      }
    }
    const language = storedLanguage === 'zh' || storedLanguage === 'zh-TW' ? 'zh-CN' : storedLanguage === 'en' ? 'en' : systemLanguage;
    document.documentElement.lang = language;
  })();
`;
