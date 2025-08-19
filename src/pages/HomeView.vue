<template>
  <div class="flex flex-col items-center gap-8 p-4">
    <!-- Filter Section -->
    <div class="w-full max-w-7xl">
      <div class="flex flex-wrap gap-4 items-center mb-6">
        <h3 class="font-semibold">Filter by Category:</h3>
        <div class="flex flex-wrap gap-2">
          <button 
            class="btn btn-sm"
            :class="selectedCategory === null ? 'btn-primary' : 'btn-outline'"
            @click="selectedCategory = null"
          >
            All
          </button>
          <button 
            v-for="category in categories"
            :key="category.id"
            class="btn btn-sm"
            :class="selectedCategory?.id === category.id ? 'btn-primary' : 'btn-outline'"
            @click="selectedCategory = category"
          >
            {{ category.name }}
          </button>
        </div>
      </div>
    </div>

    <!-- Search Results Section -->
    <div v-if="searchQuery" class="w-full">
      <h2 class="text-xl font-semibold mb-4">Search Results for "{{ searchQuery }}"</h2>
      <div class="flex flex-wrap gap-4 justify-center">
        <div v-if="filteredProducts.length === 0" class="text-center w-full py-8">
          <p class="text-gray-500">No products found matching "{{ searchQuery }}"</p>
        </div>
        
        <div
          v-for="product in filteredProducts"
          :key="product.id"
          class="card w-72 bg-base-100 shadow-xl hover:shadow-2xl transition-shadow"
        >
          <figure><img :src="product.images[0]" :alt="product.title" class="h-48 w-full object-cover" /></figure>
          <div class="card-body">
            <h2 class="card-title text-sm line-clamp-2">{{ product.title }}</h2>
            <p class="text-primary font-bold">$ {{ product.price }}</p>
            <p class="text-sm text-gray-600 line-clamp-2">{{ product.description }}</p>
            <div class="card-actions justify-end">
              <button class="btn btn-primary btn-sm" @click="handleBuy(product)">
                Beli Sekarang
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Regular Product List -->
    <div v-else class="flex flex-wrap gap-4 justify-center">
      <!-- No Products Message -->
      <div v-if="!isLoading && filteredProducts.length === 0" class="text-center w-full py-8">
        <p class="text-gray-500">No products found in this category</p>
      </div>

      <!-- Skeleton Loader -->
      <template v-else-if="isLoading">
        <div
          v-for="index in 8"
          :key="index"
          class="flex w-52 flex-col gap-4"
        >
          <div class="skeleton h-32 w-full bg-gray-300 rounded"></div>
          <div class="skeleton h-4 w-28 bg-gray-300 rounded"></div>
          <div class="skeleton h-4 w-full bg-gray-300 rounded"></div>
          <div class="skeleton h-4 w-full bg-gray-300 rounded"></div>
        </div>
      </template>

      <!-- Product List -->
      <template v-else-if="!isError">
        <div
          v-for="product in filteredPaginatedProducts"
          :key="product.id"
          class="card w-72 bg-base-100 shadow-xl hover:shadow-2xl transition-shadow"
        >
          <figure><img :src="product.images[0]" :alt="product.title" class="h-48 w-full object-cover" /></figure>
          <div class="card-body">
            <h2 class="card-title text-sm line-clamp-2">{{ product.title }}</h2>
            <p class="text-primary font-bold">$ {{ product.price }}</p>
            <p class="text-sm text-gray-600 line-clamp-2">{{ product.description }}</p>
            <div class="card-actions justify-end">
              <button class="btn btn-primary btn-sm" @click="handleBuy(product)">
                Beli Sekarang
              </button>
            </div>
          </div>
        </div>
      </template>

      <!-- Error State -->
      <div v-else class="text-red-500 font-semibold">Gagal memuat data 😢</div>
    </div>

    <!-- Pagination -->
    <div class="join" v-if="!searchQuery && !isLoading && !isError && totalFilteredPages > 1">
      <button 
        class="join-item btn" 
        :disabled="currentPage === 1"
        @click="currentPage--"
      >
        «
      </button>
      
      <button 
        v-for="pageNumber in totalFilteredPages" 
        :key="pageNumber"
        class="join-item btn"
        :class="{ 'btn-active': pageNumber === currentPage }"
        @click="currentPage = pageNumber"
      >
        {{ pageNumber }}
      </button>
      
      <button 
        class="join-item btn" 
        :disabled="currentPage === totalPages"
        @click="currentPage++"
      >
        »
      </button>
    </div>

    <!-- Product Detail Modal -->
    <dialog id="product_modal" class="modal">
      <div class="modal-box max-w-3xl">
        <form method="dialog">
          <button class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
        </form>
        <div v-if="selectedProduct" class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Product Image -->
          <div class="relative">
            <img 
              :src="selectedProduct.images[0]" 
              :alt="selectedProduct.title"
              class="w-full h-64 object-cover rounded-lg"
            />
            <span class="badge badge-primary absolute top-2 right-2 text-lg">
              $ {{ selectedProduct.price }}
            </span>
          </div>
          
          <!-- Product Details -->
          <div class="space-y-4">
            <h3 class="text-xl font-bold">{{ selectedProduct.title }}</h3>
            <p class="text-gray-600">{{ selectedProduct.description }}</p>
            <div class="space-y-2">
              <p class="font-semibold">Category: <span class="font-normal">{{ selectedProduct.category?.name }}</span></p>
              <div class="flex items-center gap-2">
                <label class="font-semibold">Quantity:</label>
                <input 
                  type="number" 
                  v-model="quantity" 
                  min="1" 
                  class="input input-bordered input-sm w-20" 
                />
              </div>
            </div>
            
            <!-- Action Buttons -->
            <div class="flex gap-2 pt-4">
              <button 
                class="btn btn-primary flex-1"
                @click="confirmPurchase"
              >
                Confirm Purchase
              </button>
              <button 
                class="btn btn-outline"
                @click="closeModal"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
      <form method="dialog" class="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
  </div>
</template>

<script setup>
import { onMounted, ref, computed, inject, watch } from "vue";

const searchQuery = inject('searchQuery', ref(''))
const isLoading = ref(true)
const products = ref([])
const categories = ref([])
const selectedCategory = ref(null)
const isError = ref(false)
const currentPage = ref(1)
const itemsPerPage = ref(8)
const selectedProduct = ref(null)
const quantity = ref(1)

// Computed property for filtered products based on category and search
const filteredProducts = computed(() => {
  if (searchQuery.value) {
    return products.value.filter(product => 
      product.title.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }
  
  if (selectedCategory.value) {
    return products.value.filter(product => 
      product.category?.id === selectedCategory.value.id
    )
  }
  
  return products.value
})

// Computed property for paginated filtered products
const filteredPaginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return filteredProducts.value.slice(start, end)
})

// Computed property for total filtered pages
const totalFilteredPages = computed(() => {
  return Math.ceil(filteredProducts.value.length / itemsPerPage.value)
})

// Watch for category changes to reset pagination
watch(selectedCategory, () => {
  currentPage.value = 1
})

const handleBuy = (product) => {
  selectedProduct.value = product;
  quantity.value = 1; // Reset quantity
  document.getElementById('product_modal').showModal();
};

const closeModal = () => {
  document.getElementById('product_modal').close();
  selectedProduct.value = null;
};

const confirmPurchase = () => {
  alert(`Pembelian berhasil!\n${quantity.value}x ${selectedProduct.value.title}\nTotal: $${selectedProduct.value.price * quantity.value}`);
  closeModal();
};

onMounted(async () => {
  try {
    isLoading.value = true
    
    // Fetch products and categories in parallel
    const [productsResponse, categoriesResponse] = await Promise.all([
      fetch("https://api.escuelajs.co/api/v1/products"),
      fetch("https://api.escuelajs.co/api/v1/categories")
    ])

    if (!productsResponse.ok || !categoriesResponse.ok) {
      throw new Error("Failed to fetch data")
    }

    const [productsData, categoriesData] = await Promise.all([
      productsResponse.json(),
      categoriesResponse.json()
    ])

    products.value = productsData
    categories.value = categoriesData
    isError.value = false
  } catch (error) {
    console.error("Fetch error:", error)
    isError.value = true
  } finally {
    isLoading.value = false
  }
})
</script>

<style scoped>
.modal-box {
  max-width: 800px;
}
</style>
