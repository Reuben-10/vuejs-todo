<template>
  <header 
    v-if="!loading"
    class="flex flex-col md:flex-row justify-center items-center gap-3 p-3 my-2"
  >
    <div class="w-full md:w-auto flex justify-center md:justify-start">
      <input
        v-model="searchTerm"
        type="text"
        placeholder="Search todos..."
        class="w-full md:w-[385px] h-[45px] px-3 border border-[#A3A3B9] rounded-[49.41px] focus:outline-none focus:shadow-[#FDBF46] dark:focus:shadow-[#FFD26F] shadow-sm"
        @input="handleSearchChange"
      />
    </div>
    
    <div class="flex flex-wrap gap-2 w-full md:w-auto justify-center md:justify-start">
      <button
        :class="`all-button z-10 flex-1 min-w-[70px] ${filter === 'all' ? '' : 'opacity-50'}`"
        @click="setFilter('all')"
      >
        all
      </button>
      <button
        :class="`pending-button z-10 flex-1 min-w-[90px] ${filter === 'pending' ? '' : 'opacity-50'}`"
        @click="setFilter('pending')"
      >
        pending
      </button>
      <button
        :class="`completed-button z-10 flex-1 min-w-[110px] ${filter === 'completed' ? '' : 'opacity-50'}`"
        @click="setFilter('completed')"
      >
        completed
      </button>
      <Button 
        class="add-button flex items-center justify-center gap-2 min-w-[90px]" 
        @click="setShowAddModal(true)"
      >
        <img src="/assets/plus.svg" alt="add" class="w-4 h-4" />
        <span>add</span>
      </Button>
    </div>
  </header>

  <!-- Loading skeleton -->
  <header 
    v-else
    class="flex flex-col md:flex-row justify-center items-center gap-3 p-3 my-2 bg-[#FEFEFB] dark:bg-[#1E1E1E]"
  >
    <Skeleton class="w-full md:w-[385px] h-[49px] rounded-[49.41px]" />
    <div class="flex flex-wrap gap-2 w-full md:w-auto justify-center">
      <Skeleton class="w-[70px] h-[40px] rounded" />
      <Skeleton class="w-[90px] h-[40px] rounded" />
      <Skeleton class="w-[110px] h-[40px] rounded" />
      <Skeleton class="w-[90px] h-[40px] rounded" />
    </div>
  </header>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useTodoStore } from '@/stores/todo'
import Button from './ui/Button.vue'
import Skeleton from './ui/Skeleton.vue'

const todoStore = useTodoStore()
const { searchTerm, filter } = storeToRefs(todoStore)
const { setSearchTerm, setShowAddModal, setFilter, setPage } = todoStore

const loading = ref(true)

onMounted(() => {
  const timer = setTimeout(() => {
    loading.value = false
  }, 500)
  
  return () => clearTimeout(timer)
})

const handleSearchChange = () => {
  setPage(1)
}
</script>