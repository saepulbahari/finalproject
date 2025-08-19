<template>
  <div class="navbar bg-base-100 shadow-sm">
    <div class="flex-none">
      <a class="btn btn-ghost text-xl">SHOPIAH</a>
    </div>
    <div class="flex-1 flex gap-2 justify-center items-center">
      <router-link to="/" class= "btn btn-ghost">HOME</router-link>
      <router-link to="/gallery" class= "btn btn-ghost">GALERY</router-link>
      <router-link to="/contacts" class= "btn btn-ghost">CONTACT</router-link>
      <router-link to="/login" class= "btn btn-ghost">LOGIN</router-link>
      <router-link to="/register" class= "btn btn-ghost">REGISTER</router-link>
    </div>
    <div class="flex gap-2">
      <div class="form-control">
        <input 
          type="text" 
          v-model="searchQuery"
          @input="handleSearch"
          placeholder="Search products..." 
          class="input input-bordered w-24 md:w-auto" 
        />
        <!-- Search Results Dropdown -->
        <ul v-if="searchResults.length && searchQuery" 
            class="menu absolute mt-2 p-2 shadow bg-base-100 rounded-box w-52 z-10">
          <li v-for="product in searchResults" 
              :key="product.id"
              @click="goToProduct(product)">
            <a class="hover:bg-base-200">
              {{ product.title }}
            </a>
          </li>
        </ul>
      </div>
      
      <div class="dropdown dropdown-end">
        <div tabindex="0" role="button" class="btn btn-ghost btn-circle avatar">
          <div class="w-10 rounded-full">
            <img
              alt="Tailwind CSS Navbar component"
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
          </div>
        </div>
        <ul
          tabindex="0"
          class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
          <li>
            <a class="justify-between">
              Profile
            </a>
          </li>
          <li><a>Logout</a></li>
        </ul>
      </div>
    </div>
  </div>
  <router-view/>
</template>

<script setup>
import { ref, onMounted, onUnmounted, provide } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const searchQuery = ref('')
const searchResults = ref([])
const products = ref([])

// Fetch products when component mounts
const fetchProducts = async () => {
  try {
    const response = await fetch('https://api.escuelajs.co/api/v1/products')
    if (!response.ok) throw new Error('Failed to fetch products')
    products.value = await response.json()
  } catch (error) {
    console.error('Error fetching products:', error)
  }
}

// Provide search query for child components
provide('searchQuery', searchQuery)

// Handle search input
const handleSearch = () => {
  if (!searchQuery.value.trim()) {
    searchResults.value = []
    return
  }

  // If we're not on the home page, navigate there
  if (router.currentRoute.value.path !== '/') {
    router.push('/')
  }

  searchResults.value = products.value
    .filter(product => 
      product.title.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
    .slice(0, 5) // Limit to 5 results
}

// Navigate to product
const goToProduct = (product) => {
  searchResults.value = []
  router.push('/')
  searchQuery.value = product.title // This will trigger the search on the home page
}

// Click outside to close dropdown
const handleClickOutside = (event) => {
  if (!event.target.closest('.form-control')) {
    searchResults.value = []
  }
}

// Lifecycle hooks
onMounted(() => {
  fetchProducts()
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.form-control {
  position: relative;
}

.menu {
  position: absolute;
  top: 100%;
  width: 100%;
  min-width: 200px;
}
</style>