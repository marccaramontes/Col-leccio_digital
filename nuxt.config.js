export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@pinia/nuxt'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      apiBase: 'https://www.dnd5eapi.co/api/2014'
    }
  },
  app: {
    head: {
      title: 'Receptari — La teva col·lecció digital',
      meta: [
        {
          name: 'description',
          content: 'Explora receptes, descobreix nous plats i desa els teus preferits.'
        }
      ]
    }
  }
})
