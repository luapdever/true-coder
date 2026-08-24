import { useCallback, useState } from 'react'

export type Theme = 'light' | 'dark'

export const THEME_STORAGE_KEY = 'fresnel-theme'

const THEME_COLOR: Record<Theme, string> = {
  light: '#fafafa',
  dark: '#0f100f',
}

/** Mirrors the inline boot script in index.html, which runs before first paint. */
export function resolveTheme(): Theme {
  const stored = localStorage.getItem(THEME_STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme])
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const resolved = resolveTheme()
    applyTheme(resolved)
    return resolved
  })

  const commit = useCallback((next: Theme) => {
    localStorage.setItem(THEME_STORAGE_KEY, next)
    applyTheme(next)
    setTheme(next)
  }, [])

  return { theme, commit }
}
