<template>
  <div v-if="hasError" class="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-[#1E1E1E] px-4">
    <div class="w-full max-w-lg bg-white dark:bg-[#232323] rounded-3xl shadow-xl border border-red-100 dark:border-red-400 p-8 sm:p-10">
      <div class="flex flex-col items-center">
        <router-link
          to="/"
          class="self-start mb-4 text-base text-blue-400 hover:underline font-medium"
        >
          ← Back
        </router-link>
        <div class="flex items-center justify-center w-16 h-16 rounded-full bg-red-50 dark:bg-red-900 mb-4">
          <svg class="w-8 h-8 text-red-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z" />
          </svg>
        </div>
        <h1 class="text-2xl sm:text-3xl font-extrabold text-red-500 mb-2 text-center">
          Something went wrong
        </h1>
        <p class="mt-2 text-gray-700 dark:text-gray-200 text-base sm:text-lg text-center">
          {{ error?.message || 'An unexpected error occurred.' }}
        </p>
        <button
          @click="reload"
          class="mt-8 px-8 py-3 bg-blue-600 hover:bg-blue-700 transition-colors text-white rounded-full font-semibold shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
        >
          Reload Page
        </button>
      </div>
    </div>
  </div>
  <slot v-else />
</template>

<script setup lang="ts">
import { ref, onErrorCaptured } from 'vue'

const hasError = ref(false)
const error = ref<Error | null>(null)

// Vue's error boundary equivalent
onErrorCaptured((err: Error, instance, info) => {
  console.error('Error caught by ErrorBoundary:', err, info)
  hasError.value = true
  error.value = err
  return false // Prevent the error from propagating further
})

const reload = () => {
  window.location.reload()
}
</script>