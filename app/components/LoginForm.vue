<template>
  <!-- Login ekrani sayfanin ortasinda duran basit bir karttir. -->
  <v-main>
    <v-container
      class="h-screen d-flex align-center justify-center bg-blue-grey-lighten-5"
      fluid
    >
      <v-card width="420" rounded="lg" elevation="8">
        <v-card-title class="text-h5 text-center">
          Giris Yap
        </v-card-title>

        <v-card-text>
          <!-- Kullanici adi veya sifre yanlis girilirse hata mesaji burada gorunur. -->
          <v-alert v-if="errorMessage" type="error" variant="tonal" class="mb-4">
            {{ errorMessage }}
          </v-alert>

          <!-- Yazilan kullanici adi username degiskenine aktarilir. -->
          <v-text-field
            v-model="username"
            label="Kullanici adi"
            prepend-inner-icon="mdi-account"
            variant="outlined"
          />

          <!-- Yazilan sifre password degiskenine aktarilir. -->
          <v-text-field
            v-model="password"
            label="Sifre"
            prepend-inner-icon="mdi-lock"
            type="password"
            variant="outlined"
          />

          <!-- Butona tiklaninca login fonksiyonu calisir. -->
          <v-btn block color="primary" size="large" @click="login">
            Giris Yap
          </v-btn>
        </v-card-text>
      </v-card>
    </v-container>
  </v-main>
</template>

<script setup>
// Login formundaki alanlar.
const username = ref('')
const password = ref('')
const errorMessage = ref('')

// Kullanici adi admin ve sifre 123456 ise dashboard sayfasina gider.
function login() {
  if (username.value === 'admin' && password.value === '123456') {
    localStorage.setItem('isLoggedIn', 'true')
    navigateTo('/dashboard')
  } else {
    errorMessage.value = 'Kullanici adi veya sifre hatali'
  }
}
</script>
