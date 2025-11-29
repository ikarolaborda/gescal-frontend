// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  modules: [
    '@pinia/nuxt',
    '@nuxtjs/tailwindcss',
    '@nuxtjs/i18n',
  ],

  // Internationalization configuration
  i18n: {
    vueI18n: './i18n.config.ts',
    defaultLocale: 'pt-BR',
    locales: [
      { code: 'pt-BR', iso: 'pt-BR', name: 'Português (Brasil)' },
      { code: 'en', iso: 'en-US', name: 'English' },
    ],
    strategy: 'no_prefix',
    detectBrowserLanguage: false,
  },

  // TypeScript configuration
  typescript: {
    strict: true,
    typeCheck: false, // Disabled for now - will enable after installing vue-tsc
  },

  // Runtime config for environment variables
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:8000/api/v1',
      appName: process.env.NUXT_PUBLIC_APP_NAME || 'GESCAL',
    },
  },

  // CSS configuration
  css: ['~/assets/css/main.css'],

  // Auto-import configuration
  imports: {
    dirs: ['stores', 'composables'],
  },

  // Component configuration - disable path prefix for cleaner usage
  components: [
    {
      path: '~/components/ui',
      pathPrefix: false,
    },
    {
      path: '~/components/layout',
      pathPrefix: false,
    },
    {
      path: '~/components/dashboard',
      pathPrefix: false,
    },
    {
      path: '~/components/features',
      pathPrefix: false,
    },
    {
      path: '~/components/forms',
      pathPrefix: false,
    },
    {
      path: '~/components/data',
      pathPrefix: false,
    },
  ],

  // App configuration
  app: {
    head: {
      title: 'GESCAL - Sistema de Gestão Social',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Sistema de Gestão de Cadastro e Assistência Social',
        },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
  },

  // Build configuration
  vite: {
    define: {
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false,
    },
  },
})
