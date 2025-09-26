<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-2xl font-bold mb-4">Error Boundary Test Page</h1>
    <p class="mb-4">This is a test page for error boundary functionality.</p>
    <button 
      class="bg-red-500 text-white px-4 py-2 rounded"
      @click="throwError"
    >
      Throw Error
    </button>
    <router-link to="/" class="ml-4 text-blue-500 hover:underline">← Back to List</router-link>
  </div>
</template>

<script setup lang="ts">
const throwError = () => {
  throw new Error('Test error from Error Boundary page')
}
</script>