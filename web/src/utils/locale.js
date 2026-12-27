export const SUPPORTED_LANGUAGES = ['pt', 'en', 'es', 'fr', 'ja', 'zh']
export const FALLBACK_LANGUAGE = 'pt'

export function normalizeLanguage(language) {
  if (typeof language !== 'string') return null
  const code = language.trim().toLowerCase().split(';')[0].split(/[-_]/)[0]
  return SUPPORTED_LANGUAGES.includes(code) ? code : null
}

export function detectBrowserLanguage(languages) {
  const list = Array.isArray(languages) ? languages : [languages]
  for (const language of list) {
    const code = normalizeLanguage(language)
    if (code) return code
  }
  return FALLBACK_LANGUAGE
}

export function getBrowserLanguages() {
  if (typeof navigator === 'undefined') return []
  if (Array.isArray(navigator.languages) && navigator.languages.length > 0) {
    return navigator.languages
  }
  return [navigator.language, navigator.userLanguage].filter(Boolean)
}
