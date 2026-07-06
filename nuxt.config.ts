// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
   modules: [
    'vuetify-nuxt-module'
  ],

  css: [
    '@mdi/font/css/materialdesignicons.css'
  ],

  vuetify: {
    moduleOptions: {
      /* isteğe bağlı ayarlar */
    },
    vuetifyOptions: {
      theme: {
        defaultTheme: 'light'
      }
    }
  }
 
 
})
