// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  typescript: { typeCheck: true },
  components: true,
  imports: {
    dirs: [ 'shared/*.ts' ],
  },
  css: [ '~/assets/css/default.css' ],
  modules: ['@nuxtjs/google-fonts'],
  googleFonts: {
    families: {
      Roboto: true,
    },
  },
  nitro: {
    routeRules: {
      'https://pokeapi.co/api/v2/pokemon**': {
        cache: { maxAge: 3600, swr: true }
      }
    }
  }
});