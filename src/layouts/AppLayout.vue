<template>
  <ErrorBoundary>
    <div class="bg-[#FEFEFB] dark:bg-[#1E1E1E]">
      <Navbar />
      <Header v-if="!isDetailPage" />
      <router-view />
    </div>
  </ErrorBoundary>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ErrorBoundary from '@/components/ErrorBoundary.vue'
import Navbar from '@/components/Navbar.vue'
import Header from '@/components/Header.vue'

const route = useRoute()

// Check if current route is a detail page
const isDetailPage = computed(() => {
  return route.path.startsWith('/todos/')
})
</script>