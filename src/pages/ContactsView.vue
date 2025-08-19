<template>
  <div class="min-h-screen bg-base-200 py-12">
    <div class="container mx-auto px-4">
      <div class="card bg-base-100 shadow-xl max-w-2xl mx-auto">
        <div class="card-body">
          <h2 class="card-title text-3xl font-bold text-center mb-6">Contact Us</h2>
          
          <form @submit.prevent="handleSubmit">
            <!-- Name Fields -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="form-control w-full">
                <label class="label">
                  <span class="label-text">First Name</span>
                </label>
                <input 
                  type="text" 
                  v-model="firstName"
                  placeholder="Enter your first name"
                  class="input input-bordered w-full" 
                  required
                />
              </div>

              <div class="form-control w-full">
                <label class="label">
                  <span class="label-text">Last Name</span>
                </label>
                <input 
                  type="text" 
                  v-model="lastName"
                  placeholder="Enter your last name"
                  class="input input-bordered w-full" 
                  required
                />
              </div>
            </div>

            <!-- Email -->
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

            <!-- Subject -->
            <div class="form-control w-full mt-4">
              <label class="label">
                <span class="label-text">Subject</span>
              </label>
              <input 
                type="text" 
                v-model="subject"
                placeholder="Enter message subject"
                class="input input-bordered w-full" 
                required
              />
            </div>

            <!-- Message -->
            <div class="form-control w-full mt-4">
              <label class="label">
                <span class="label-text">Message</span>
              </label>
              <textarea 
                v-model="message"
                placeholder="Type your message here"
                class="textarea textarea-bordered h-32" 
                required
              ></textarea>
            </div>

            <!-- Submit Button -->
            <div class="card-actions mt-6">
              <button 
                type="submit" 
                class="btn btn-primary w-full"
                :disabled="isLoading"
              >
                {{ isLoading ? 'Sending...' : 'Send Message' }}
              </button>
            </div>
          </form>

          <!-- Contact Information -->
          <div class="divider">OR</div>

          <div class="text-center space-y-4">
            <h3 class="font-semibold text-lg">Informasi Kontak</h3>
            <div class="space-y-2">
              <p><i class="fas fa-map-marker-alt mr-2"></i> Bandung</p>
              <p><i class="fas fa-phone mr-2"></i> (022) 234 567 890</p>
              <p><i class="fas fa-envelope mr-2"></i> kontak@sopiah.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const firstName = ref('')
const lastName = ref('')
const email = ref('')
const subject = ref('')
const message = ref('')
const isLoading = ref(false)

const handleSubmit = async () => {
  try {
    isLoading.value = true
    // Add your form submission logic here
    console.log('Form submitted:', {
      firstName: firstName.value,
      lastName: lastName.value,
      email: email.value,
      subject: subject.value,
      message: message.value
    })
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Reset form
    firstName.value = ''
    lastName.value = ''
    email.value = ''
    subject.value = ''
    message.value = ''
    
    alert('Message sent successfully!')
    
  } catch (error) {
    console.error('Submission error:', error)
    alert('Failed to send message. Please try again.')
  } finally {
    isLoading.value = false
  }
}
</script>