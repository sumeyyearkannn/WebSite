<template>
  <v-main>
    <!-- Ortak menu componenti bu sayfada cagrilir. -->
    <AppMenu />

    <v-container class="pt-16 mt-6">
      <h1 class="text-h4 mb-6">
        Urunler
      </h1>

      <v-row>
        <!-- Bu form yeni urun bilgilerini alir. -->
        <v-col cols="12" md="4">
          <v-card>
            <v-card-title>Yeni Urun Ekle</v-card-title>
            <v-card-text>
              <!-- Formdaki alanlar newProduct nesnesine baglidir. -->
              <v-text-field
                v-model="newProduct.name"
                label="Urun adi"
                variant="outlined"
              />
              <v-text-field
                v-model="newProduct.category"
                label="Kategori"
                variant="outlined"
              />
              <v-text-field
                v-model.number="newProduct.count"
                label="Adet"
                type="number"
                variant="outlined"
              />
              <v-text-field
                v-model.number="newProduct.price"
                label="Fiyat"
                type="number"
                variant="outlined"
              />
              <v-alert v-if="formError" type="warning" variant="tonal" class="mb-4">
                {{ formError }}
              </v-alert>
              <!-- Butona tiklaninca saveProduct fonksiyonu urunu listeye ekler. -->
              <v-btn block color="primary" @click="saveProduct">
                Urun Ekle
              </v-btn>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Masaustu gorunumde urunler tablo olarak listelenir. -->
        <v-col cols="12" md="8">
          <v-card class="d-none d-sm-block">
            <v-card-title>Urun Listesi</v-card-title>
            <v-table>
              <thead>
                <tr>
                  <th>Urun</th>
                  <th>Kategori</th>
                  <th>Adet</th>
                  <th>Fiyat</th>
                  <th>Durum</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <!-- Her urun icin tabloda bir satir olusturulur. -->
                <tr
                  v-for="product in products"
                  :key="product.id"
                >
                  <td>{{ product.name }}</td>
                  <td>{{ product.category }}</td>
                  <td>{{ product.count }}</td>
                  <td>{{ product.price }} TL</td>
                  <td>
                    <!-- Stok 5ten kucukse Az stok, degilse Yeterli yazar. -->
                    <v-chip
                      :color="product.count < 5 ? 'orange' : 'green'"
                      size="small"
                      variant="tonal"
                    >
                      {{ product.count < 5 ? 'Az stok' : 'Yeterli' }}
                    </v-chip>
                  </td>
                  <td class="text-right">
                    <!-- Silme butonu urunun id degerini removeProduct fonksiyonuna gonderir. -->
                    <v-btn
                      icon="mdi-delete"
                      color="error"
                      variant="text"
                      @click="removeProduct(product.id)"
                    />
                  </td>
                </tr>
              </tbody>
            </v-table>
          </v-card>
        </v-col>
      </v-row>

      <!-- Mobil ekranda tablo yerine daha okunabilir liste kullanilir. -->
      <v-card class="d-sm-none mt-4">
        <v-list lines="three">
          <v-list-item
            v-for="product in products"
            :key="product.id"
            prepend-icon="mdi-package-variant"
            :title="product.name"
            :subtitle="product.category + ' - ' + product.count + ' adet - ' + product.price + ' TL'"
          >
            <template #append>
              <v-btn
                icon="mdi-delete"
                color="error"
                variant="text"
                @click="removeProduct(product.id)"
              />
            </template>
          </v-list-item>
        </v-list>
      </v-card>
    </v-container>
  </v-main>
</template>

<script setup>
// Products sayfasinda kullanilacak urun dizisi.
// Ekranda v-for ile bu dizinin elemanlari listelenir.
const products = ref([])

// products.json dosyasindaki urunleri okuyup products dizisine ekler.
async function loadProducts() {
  const response = await fetch('/products.json')
  const jsonProducts = await response.json()

  for (let i = 0; i < jsonProducts.length; i++) {
    products.value.push(jsonProducts[i])
  }
}

// Urun ekleme formundaki hata mesajini tutar.
const formError = ref('')

// Yeni urun formundaki alanlar burada tutulur.
const newProduct = ref({
  name: '',
  category: '',
  count: 1,
  price: 0
})

// Formdaki bilgileri kontrol eder ve yeni urunu products dizisine ekler.
function saveProduct() {
  if (!newProduct.value.name || !newProduct.value.category) {
    formError.value = 'Urun adi ve kategori bos olamaz'
    return
  }

  if (newProduct.value.count <= 0 || newProduct.value.price < 0) {
    formError.value = 'Adet 0dan buyuk, fiyat 0 veya daha buyuk olmali'
    return
  }

  // Yeni urun once basit bir nesne olarak hazirlanir.
  const product = {
    id: Date.now(),
    name: newProduct.value.name,
    category: newProduct.value.category,
    count: newProduct.value.count,
    price: newProduct.value.price
  }

  // push komutu dizinin sonuna yeni urun ekler.
  products.value.push(product)

  // Urun eklendikten sonra form tekrar bos hale getirilir.
  newProduct.value = {
    name: '',
    category: '',
    count: 1,
    price: 0
  }
  formError.value = ''
}

// Silinecek urun id ile bulunur ve diziden cikarilir.
function removeProduct(id) {
  for (let i = 0; i < products.value.length; i++) {
    if (products.value[i].id === id) {
      // splice diziden eleman silmek icin kullanilir.
      products.value.splice(i, 1)
      break
    }
  }
}

onMounted(() => {
  // Giris yapilmadiysa urunler sayfasi acilmasin, login sayfasina donsun.
  if (localStorage.getItem('isLoggedIn') !== 'true') {
    navigateTo('/')
    return
  }

  // Sayfa acilinca urunler JSON dosyasindan okunur.
  loadProducts()
})
</script>
