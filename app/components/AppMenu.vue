<template>
  <!-- Dashboard ve Urunler sayfalarinda ortak kullanilan ust menu. -->
  <v-app-bar color="primary">
    <v-app-bar-nav-icon @click="drawer = !drawer" />
    <v-app-bar-title> Stok Takip Paneli</v-app-bar-title>
    <v-spacer />
    <v-btn icon="mdi-logout" @click="logout" />
  </v-app-bar>

  <!-- Hamburger menuden sayfalar arasi gecis yapilir. -->
  <v-navigation-drawer v-model="drawer" temporary>
    <v-list nav>
      <v-list-item
        prepend-icon="mdi-view-dashboard"
        title="Dashboard"
        @click="goToPage('/dashboard')"
      />
      <v-list-item
        prepend-icon="mdi-tshirt-crew"
        title="Urunler"
        @click="goToPage('/products')"
      />
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
// drawer hamburger menunun acik/kapali durumunu tutar.
const drawer = ref(false)

// Secilen sayfaya gider ve menuyu kapatir.
function goToPage(path) {
  drawer.value = false
  navigateTo(path)
}

// Cikis yapinca login bilgisini siler ve ana sayfaya doner.
function logout() {
  localStorage.removeItem('isLoggedIn')
  navigateTo('/')
}
</script>
