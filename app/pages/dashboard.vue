<template>
  <v-main>
    <!-- Ortak menu componenti bu sayfada cagrilir. -->
    <AppMenu />

    <v-container class="pt-16 mt-6">
      <h1 class="text-h4 mb-6">
        Dashboard
      </h1>

      <v-row>
        <!-- Toplam stok karti: tum urun adetlerini toplar. -->
        <v-col cols="12" sm="6" lg="3">
          <v-card rounded="lg">
            <v-card-text>
              <div class="text-blue-grey-darken-1 font-weight-bold">Toplam Stok</div>
              <div class="text-h4 font-weight-bold text-primary mt-2">{{ totalProductCount }}</div>
              <div class="text-body-2 text-blue-grey mt-1">Listedeki tum urun adedi</div>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Urun cesidi karti: listede kac farkli urun oldugunu gosterir. -->
        <v-col cols="12" sm="6" lg="3">
          <v-card rounded="lg">
            <v-card-text>
              <div class="text-blue-grey-darken-1 font-weight-bold">Urun Cesidi</div>
              <div class="text-h4 font-weight-bold text-primary mt-2">{{ products.length }}</div>
              <div class="text-body-2 text-blue-grey mt-1">Farkli urun sayisi</div>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Kategori karti: farkli kategori sayisini hesaplar. -->
        <v-col cols="12" sm="6" lg="3">
          <v-card rounded="lg">
            <v-card-text>
              <div class="text-blue-grey-darken-1 font-weight-bold">Kategori</div>
              <div class="text-h4 font-weight-bold text-primary mt-2">{{ categoryCount }}</div>
              <div class="text-body-2 text-blue-grey mt-1">Farkli kategori sayisi</div>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Stok degeri karti: adet ile fiyatlari carpip toplam degeri verir. -->
        <v-col cols="12" sm="6" lg="3">
          <v-card rounded="lg">
            <v-card-text>
              <div class="text-blue-grey-darken-1 font-weight-bold">Stok Degeri</div>
              <div class="text-h4 font-weight-bold text-primary mt-2">{{ totalStockValue }} TL</div>
              <div class="text-body-2 text-blue-grey mt-1">Adet ve fiyat toplami</div>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Basit bar chart: her urunun stok adedini cubuk olarak gosterir. -->
        <v-col cols="12" md="8">
          <v-card class="fill-height">
            <v-card-title>Urun Adetleri</v-card-title>
            <v-card-text>
              <!-- v-for products dizisindeki her urun icin bir satir olusturur. -->
              <div
                v-for="product in products"
                :key="product.id"
                class="mb-4"
              >
                <div class="font-weight-bold mb-1">
                  {{ product.name }}
                </div>
                <!-- getBarPercent ile cubugun doluluk orani urun adedine gore ayarlanir. -->
                <v-progress-linear
                  :model-value="getBarPercent(product.count)"
                  color="primary"
                  height="32"
                  rounded
                >
                  <strong class="text-white">
                    {{ product.count }}
                  </strong>
                </v-progress-linear>
              </div>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Sag tarafta kisa stok bilgileri bulunur. -->
        <v-col cols="12" md="4">
          <v-card class="fill-height">
            <v-card-title>Stok Ozeti</v-card-title>
            <v-card-text>
              <v-list>
                <v-list-item
                  prepend-icon="mdi-star"
                  title="En cok stoklanan urun"
                  :subtitle="mostStockedProduct.name + ' - ' + mostStockedProduct.count + ' adet'"
                />
                <v-list-item
                  prepend-icon="mdi-alert"
                  title="Az stoklu urun"
                  :subtitle="lowStockProducts.length + ' urun 5 adedin altinda'"
                />
                <v-list-item
                  prepend-icon="mdi-cash"
                  title="Ortalama fiyat"
                  :subtitle="averagePrice + ' TL'"
                />
              </v-list>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>

<script setup>
// Dashboard sayfasinda kullanilacak urun dizisi.
const products = ref([])

// products.json dosyasindaki urunleri okuyup products dizisine ekler.
async function loadProducts() {
  const response = await fetch('/products.json')
  const jsonProducts = await response.json()

  for (let i = 0; i < jsonProducts.length; i++) {
    products.value.push(jsonProducts[i])
  }
}

// Tum urunlerin adetlerini klasik for dongusuyle toplar.
const totalProductCount = computed(() => {
  let total = 0

  for (let i = 0; i < products.value.length; i++) {
    total = total + products.value[i].count
  }

  return total
})

// Her urunun adet ve fiyatini carpar, sonucu toplam stok degerine ekler.
const totalStockValue = computed(() => {
  let total = 0

  for (let i = 0; i < products.value.length; i++) {
    const productTotal = products.value[i].count * products.value[i].price
    total = total + productTotal
  }

  return total
})

// Farkli kategori sayisini temel dizi ve for dongusuyle hesaplar.
const categoryCount = computed(() => {
  const categories = []

  for (let i = 0; i < products.value.length; i++) {
    const category = products.value[i].category

    if (!categories.includes(category)) {
      categories.push(category)
    }
  }

  return categories.length
})

// Bar chart icin en yuksek stok miktarini bulur.
const maxProductCount = computed(() => {
  let maxCount = 1

  for (let i = 0; i < products.value.length; i++) {
    if (products.value[i].count > maxCount) {
      maxCount = products.value[i].count
    }
  }

  return maxCount
})

// En cok stoklanan urunu for dongusuyle bulur.
const mostStockedProduct = computed(() => {
  if (products.value.length === 0) {
    return { name: '-', count: 0 }
  }

  let biggestProduct = products.value[0]

  for (let i = 1; i < products.value.length; i++) {
    if (products.value[i].count > biggestProduct.count) {
      biggestProduct = products.value[i]
    }
  }

  return biggestProduct
})

// Stok adedi 5ten kucuk olan urunleri yeni bir diziye ekler.
const lowStockProducts = computed(() => {
  const lowProducts = []

  for (let i = 0; i < products.value.length; i++) {
    if (products.value[i].count < 5) {
      lowProducts.push(products.value[i])
    }
  }

  return lowProducts
})

// Urun fiyatlarini tek tek toplar ve urun sayisina bolerek ortalamayi bulur.
const averagePrice = computed(() => {
  if (products.value.length === 0) {
    return 0
  }

  let totalPrice = 0

  for (let i = 0; i < products.value.length; i++) {
    totalPrice = totalPrice + products.value[i].price
  }

  return Math.round(totalPrice / products.value.length)
})

// Bar chart cubugunun yuzde kac dolu olacagini hesaplar.
function getBarPercent(count) {
  return (count / maxProductCount.value) * 100
}

onMounted(() => {
  // Giris yapilmadiysa dashboard acilmasin, login sayfasina donsun.
  if (localStorage.getItem('isLoggedIn') !== 'true') {
    navigateTo('/')
    return
  }

  // Sayfa acilinca urunler JSON dosyasindan okunur.
  loadProducts()
})
</script>
