<template>
  <div class="container mx-auto p-4">
    <!-- Loading State -->
    <div v-if="isLoading" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <div v-for="n in 8" :key="n" class="animate-pulse">
        <div class="aspect-square bg-gray-300 rounded-lg"></div>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="text-center py-10">
      <div class="text-red-500 text-xl">{{ error }}</div>
    </div>

    <!-- Gallery Grid -->
    <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <div 
        v-for="product in products" 
        :key="product.id"
        class="group relative aspect-square overflow-hidden rounded-xl cursor-pointer hover:shadow-xl transition-all duration-300"
        @click="openLightbox(product)"
      >
        <!-- Product Image -->
        <img 
          :src="product.images[0]" 
          :alt="product.title"
          class="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
          @error="handleImageError"
        />
        
        <!-- Overlay on Hover -->
        <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div class="absolute bottom-0 left-0 right-0 p-4 text-white">
            <h3 class="text-lg font-semibold line-clamp-1">{{ product.title }}</h3>
            <p class="text-sm opacity-90 line-clamp-2">{{ product.description }}</p>
            <span class="inline-block mt-2 px-3 py-1 bg-primary/80 rounded-full text-sm">
              $ {{ product.price }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Lightbox Modal -->
    <dialog id="lightbox_modal" class="modal">
      <div class="modal-box max-w-5xl p-0 bg-transparent">
        <form method="dialog">
          <button class="btn btn-circle btn-ghost absolute right-2 top-2 text-white z-10">✕</button>
        </form>
        
        <div v-if="selectedProduct" class="bg-base-100 rounded-lg overflow-hidden">
          <!-- Image Slider -->
          <div class="relative">
            <div class="overflow-hidden">
              <div class="flex transition-transform duration-300" :style="{ transform: `translateX(-${currentImageIndex * 100}%)` }">
                <img 
                  v-for="(image, index) in selectedProduct.images" 
                  :key="index"
                  :src="image"
                  :alt="`${selectedProduct.title} - Image ${index + 1}`"
                  class="w-full h-[60vh] object-contain bg-black/90"
                  @error="handleImageError"
                />
              </div>
            </div>
            
            <!-- Navigation Arrows -->
            <button 
              v-if="selectedProduct.images.length > 1"
              class="absolute left-2 top-1/2 -translate-y-1/2 btn btn-circle btn-ghost text-white"
              @click.stop="previousImage"
            >
              ❮
            </button>
            <button 
              v-if="selectedProduct.images.length > 1"
              class="absolute right-2 top-1/2 -translate-y-1/2 btn btn-circle btn-ghost text-white"
              @click.stop="nextImage"
            >
              ❯
            </button>
          </div>

          <!-- Product Details -->
          <div class="p-6 bg-base-100">
            <div class="flex justify-between items-start gap-4">
              <div>
                <h2 class="text-2xl font-bold">{{ selectedProduct.title }}</h2>
                <p class="text-gray-600 mt-2">{{ selectedProduct.description }}</p>
              </div>
              <div class="text-2xl font-bold text-primary">
                $ {{ selectedProduct.price }}
              </div>
            </div>
            
            <!-- Action Buttons -->
            <div class="flex gap-4 mt-6">
              <button class="btn btn-primary flex-1" @click="handleBuy(selectedProduct)">
                Buy Now
              </button>
              <button class="btn btn-outline" @click="closeLightbox">
                Close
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
import { ref, onMounted } from 'vue'

const products = ref([])
const isLoading = ref(true)
const error = ref(null)
const selectedProduct = ref(null)
const currentImageIndex = ref(0)
const scrollContainer = ref(null)

const handleImageError = (event) => {
  event.target.src = 'https://via.placeholder.com/300x300'
}

const openLightbox = (product) => {
  selectedProduct.value = product
  currentImageIndex.value = 0
  document.getElementById('lightbox_modal').showModal()
}

const closeLightbox = () => {
  document.getElementById('lightbox_modal').close()
  selectedProduct.value = null
}

const nextImage = () => {
  if (!selectedProduct.value) return
  currentImageIndex.value = (currentImageIndex.value + 1) % selectedProduct.value.images.length
}

const previousImage = () => {
  if (!selectedProduct.value) return
  currentImageIndex.value = currentImageIndex.value === 0 
    ? selectedProduct.value.images.length - 1 
    : currentImageIndex.value - 1
}

const handleBuy = (product) => {
  alert(`Adding ${product.title} to cart`)
}

onMounted(async () => {
  try {
    const response = await fetch('https://api.escuelajs.co/api/v1/products')
    if (!response.ok) throw new Error('Failed to fetch products')
    products.value = await response.json()
  } catch (e) {
    error.value = 'Failed to load gallery items'
    console.error('Error:', e)
  } finally {
    isLoading.value = false
  }
})
</script>

<style scoped>
.modal-box {
  max-width: 90vw;
}

@media (min-width: 1024px) {
  .modal-box {
    max-width: 80vw;
  }
}
</style>