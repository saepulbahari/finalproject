<template>
  <div class="min-h-screen flex items-center justify-center bg-base-200">
    <div class="card w-96 bg-base-100 shadow-xl">
      <div class="card-body">
        <h2 class="card-title text-2xl font-bold text-center mb-6">Register</h2>
        
        <form @submit.prevent="handleRegister">
          <div class="form-control w-full">
            <label class="label">
              <span class="label-text">Full Name</span>
            </label>
            <input 
              type="text" 
              v-model="fullName"
              placeholder="Enter your full name"
              class="input input-bordered w-full" 
              required
            />
          </div>

          <div class="form-control w-full mt-4">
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
              placeholder="Create a password"
              class="input input-bordered w-full" 
              required
            />
          </div>

          <div class="form-control w-full mt-4">
            <label class="label">
              <span class="label-text">Confirm Password</span>
            </label>
            <input 
              type="password" 
              v-model="confirmPassword"
              placeholder="Confirm your password"
              class="input input-bordered w-full" 
              required
            />
          </div>

          <div class="form-control mt-4">
            <label class="label cursor-pointer">
              <span class="label-text">I agree to the Terms & Conditions</span>
              <input type="checkbox" v-model="agreeToTerms" class="checkbox checkbox-primary" required />
            </label>
          </div>

          <div class="card-actions mt-6">
            <button 
              type="submit" 
              class="btn btn-primary w-full"
              :disabled="isLoading || !isFormValid"
            >
              {{ isLoading ? 'Creating Account...' : 'Register' }}
            </button>
          </div>
        </form>

        <div class="divider">OR</div>

        <div class="text-center">
          <p class="text-sm">Already have an account?</p>
          <router-link to="/login" class="link link-primary">Login here</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const fullName = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const agreeToTerms = ref(false)
const isLoading = ref(false)

const isFormValid = computed(() => {
  return fullName.value && email.value && password.value && confirmPassword.value && agreeToTerms.value
})

const handleRegister = () => {
  if (!isFormValid.value) return

  isLoading.value = true

  // Simulate an API call
  setTimeout(() => {
    isLoading.value = false
    router.push('/login')
  }, 2000)
}
</script>

<style scoped>
.bg-base-200 {
  background-color: #f9fafb;
}

.bg-base-100 {
  background-color: #ffffff;
}

.card {
  border-radius: 0.5rem;
}

.card-title {
  font-size: 1.5rem;
}

.input {
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  padding: 0.5rem;
}

.input-bordered {
  border-color: #cbd5e1;
}

.btn-primary {
  background-color: #3b82f6;
  color: #ffffff;
}

.btn-primary:hover {
  background-color: #2563eb;
}

.link-primary {
  color: #3b82f6;
}

.link-primary:hover {
  text-decoration: underline;
}
</style>