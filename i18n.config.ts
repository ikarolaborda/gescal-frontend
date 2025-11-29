import ptBR from './app/locales/pt-BR.json'
import en from './app/locales/en.json'

export default defineI18nConfig(() => ({
  legacy: false,
  locale: 'pt-BR',
  fallbackLocale: 'pt-BR',
  messages: {
    'pt-BR': ptBR,
    en: en
  }
}))
