<template>
  <div class="min-h-screen flex items-center justify-center bg-base-200">
    <div class="card w-96 bg-base-100 shadow-xl">
      <div class="card-body">
        <h2 class="card-title text-2xl font-bold text-center mb-6">Login</h2>
        
        <form @submit.prevent="handleLogin">
          <div class="form-control w-full">
            <label class="label">
              <span class="label-text">Email</span>
            </label>
            <input 
              type="email" 
              v-model="email"
              placeholder="Enter your email"
              class="input input-bordered w-full" 
              required
            />
          </div>

          <div class="form-control w-full mt-4">
            <label class="label">
              <span class="label-text">Password</span>
            </label>
            <input 
              type="password" 
              v-model="password"
              placeholder="Enter your password"
              class="input input-bordered w-full" 
              required
            />
          </div>

          <div class="form-control mt-2">
            <label class="label cursor-pointer">
              <span class="label-text">Remember me</span>
              <input type="checkbox" v-model="rememberMe" class="checkbox checkbox-primary" />
            </label>
          </div>

          <div class="card-actions mt-6">
            <button 
              type="submit" 
              class="btn btn-primary w-full"
              :disabled="isLoading"
            >
              {{ isLoading ? 'Loading...' : 'Login' }}
            </button>
          </div>
        </form>

        <div class="divider">OR</div>

        <div class="text-center">
          <a href="#" class="link link-primary">Forgot Password?</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const password = ref('')
const rememberMe = ref(false)
const isLoading = ref(false)

const handleLogin = async () => {
  try {
    isLoading.value = true
    // Add your login logic here
    console.log('Login attempt with:', {
      email: email.value,
      password: password.value,
      rememberMe: rememberMe.value
    })
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
  } catch (error) {
    console.error('Login error:', error)
  } finally {
    isLoading.value = false
  }
}
</script>