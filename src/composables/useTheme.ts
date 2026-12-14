import { computed, ref, watchEffect } from 'vue'
import { DEFAULT_THEME, THEMES, type Theme, type ThemeId } from '../themes'

const STORAGE_KEY = 'portfolio-theme'

function isThemeId(value: unknown): value is ThemeId {
  return THEMES.some((theme) => theme.id === value)
}

function readStoredTheme(): ThemeId {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (isThemeId(stored)) return stored
  } catch {
    // localStorage indisponible (navigation privée, iframe) : thème par défaut
  }
  return DEFAULT_THEME
}

// État partagé : un seul thème pour toute l'app.
const themeId = ref<ThemeId>(readStoredTheme())

const theme = computed<Theme>(
  () => THEMES.find((t) => t.id === themeId.value) ?? THEMES.find((t) => t.id === DEFAULT_THEME)!,
)

let applied = false

function applyTheme() {
  if (applied) return
  applied = true
  watchEffect(() => {
    const root = document.documentElement
    for (const [name, value] of Object.entries(theme.value.vars)) {
      root.style.setProperty(`--${name}`, value)
    }
    root.dataset.theme = theme.value.id
    try {
      localStorage.setItem(STORAGE_KEY, theme.value.id)
    } catch {
      // pas de persistance possible : on garde le thème pour la session
    }
  })
}

export function useTheme() {
  applyTheme()

  function setTheme(id: ThemeId) {
    themeId.value = id
  }

  return { theme, themeId, themes: THEMES, setTheme }
}
