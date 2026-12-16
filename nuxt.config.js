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
      title: 'Bestiario D&D — Colección de monstruos',
      meta: [
        {
          name: 'description',
          content: 'Explora monstruos de Dungeons & Dragons, consulta sus características y guarda tus favoritos.'
        }
      ]
    }
  }
})
