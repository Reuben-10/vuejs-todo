import { ref, watch, onMounted } from 'vue'

export type Theme = 'dark' | 'light' | 'system'

const STORAGE_KEY = 'vite-ui-theme'

// Global state for theme
const theme = ref<Theme>('system')
const isDark = ref(false)

export function useTheme() {
  const setTheme = (newTheme: Theme) => {
    theme.value = newTheme
    localStorage.setItem(STORAGE_KEY, newTheme)
    applyTheme(newTheme)
  }

  const applyTheme = (currentTheme: Theme) => {
    const root = document.documentElement
    const body = document.body

    // Remove existing theme classes on both html and body to avoid stale state
    root.classList.remove('light', 'dark')
    body.classList.remove('light', 'dark')

    // Re-evaluate system preference each time
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

    const nextClass = currentTheme === 'system'
      ? (prefersDark ? 'dark' : 'light')
      : currentTheme

    root.classList.add(nextClass)
    isDark.value = nextClass === 'dark'

    // Optional: keep a data attribute for easier debugging/theming hooks
    root.setAttribute('data-theme', nextClass)
  }

  const initTheme = () => {
    // Get theme from localStorage or default to system
    const savedTheme = (localStorage.getItem(STORAGE_KEY) as Theme) || 'system'
    theme.value = savedTheme
    applyTheme(savedTheme)

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleSystemChange = () => {
      if (theme.value === 'system') {
        applyTheme('system')
      }
    }
    
    mediaQuery.addEventListener('change', handleSystemChange)
    
    // Return cleanup function
    return () => {
      mediaQuery.removeEventListener('change', handleSystemChange)
    }
  }

  // Watch for theme changes and apply them
  watch(theme, (newTheme) => {
    applyTheme(newTheme)
  })

  return {
    theme,
    isDark,
    setTheme,
    initTheme,
  }
}

// Initialize theme on first load
let isInitialized = false

export function initializeTheme() {
  if (!isInitialized && typeof window !== 'undefined') {
    const { initTheme } = useTheme()
    initTheme()
    isInitialized = true
  }
}