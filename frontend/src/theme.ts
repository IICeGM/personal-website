export type Theme = 'light' | 'dark'

const THEME_STORAGE_KEY = 'portfolio-theme'

/**
 * Reads the initial theme from the <html> attribute set by the anti-flash script
 * in index.html, falling back to the OS color-scheme preference.
 */
export function getInitialTheme(): Theme {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.dataset.theme
    if (attr === 'light' || attr === 'dark') return attr
  }
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }
  return 'light'
}

/**
 * Applies the selected theme to <html> (`data-theme` + `.dark` class for Tailwind)
 * and persists the preference in localStorage.
 */
export function applyTheme(theme: Theme): void {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = theme
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#080b10' : '#f8fafc')
    }
  }
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Ignore storage quota or private-browsing errors.
  }
}
