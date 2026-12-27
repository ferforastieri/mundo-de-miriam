import { createI18n } from 'vue-i18n'
import pt from './locales/pt.json'
import en from './locales/en.json'
import es from './locales/es.json'
import fr from './locales/fr.json'
import ja from './locales/ja.json'
import zh from './locales/zh.json'
import { detectBrowserLanguage, getBrowserLanguages } from './utils/locale'

const detectLanguage = () => detectBrowserLanguage(getBrowserLanguages())

try {
  localStorage.removeItem('userLanguagePreference')
} catch (error) {
}

const i18n = createI18n({
  legacy: false,
  locale: detectLanguage(),
  fallbackLocale: 'pt',
  messages: {
    pt,
    en,
    es,
    fr,
    ja,
    zh
  }
})

window.addEventListener('languagechange', () => {
  const newLanguage = detectLanguage()
  if (newLanguage !== i18n.global.locale.value) {
    i18n.global.locale.value = newLanguage
  }
})

export default i18n
