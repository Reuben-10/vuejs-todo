<template>
  <main class="w-full max-w-lg mx-auto p-4 sm:p-8 bg-transparent rounded-3xl shadow-lg border border-[#FDBF46] dark:border-[#53462b] mt-6 sm:mt-12">
    <!-- Loading skeleton -->
    <div v-if="loading" class="w-full flex flex-col items-center p-4 sm:p-8">
      <Skeleton class="w-16 h-16 mb-4 rounded-full" />
      <Skeleton class="h-8 w-2/3 mb-4 rounded-xl" />
      <Skeleton class="h-6 w-1/2 mb-2 rounded-xl" />
      <Skeleton class="h-5 w-1/3 mb-6 rounded-xl" />
      <div class="flex flex-col sm:flex-row gap-4 w-full justify-center mb-6">
        <Skeleton class="h-8 w-24 rounded-xl" />
        <Skeleton class="h-8 w-24 rounded-xl" />
      </div>
      <Skeleton class="h-10 w-32 rounded-full" />
    </div>

    <!-- Content -->
    <div v-else-if="todo">
      <!-- Header with title and back link -->
      <header class="mb-6 sm:mb-8 flex flex-col sm:flex-row justify-between items-center gap-2">
        <h2 class="text-xl sm:text-2xl font-bold text-[#5B6097] tracking-tight">Todo Details</h2>
        <router-link to="/" class="text-base text-blue-600 hover:underline font-medium">
          ← Back
        </router-link>
      </header>

      <!-- Todo details section -->
      <section class="p-4 sm:p-6 bg-transparent rounded-2xl shadow-sm border flex flex-col items-center gap-6 sm:gap-8 border-[#FDBF46] dark:border-[#53462b]">
        <!-- Editing form -->
        <form 
          v-if="isEditing" 
          @submit.prevent="handleSave"
          class="flex flex-col gap-4 sm:gap-6 w-full max-w-md items-center"
        >
          <input
            v-model="editingText"
            class="px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-400 w-full text-gray-800 bg-white placeholder-gray-400 text-base sm:text-lg shadow-sm"
            maxlength="100"
            required
            placeholder="Edit your todo..."
            ref="editInput"
          />
          <textarea
            v-model="editingDescription"
            class="px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-400 w-full text-gray-800 bg-white placeholder-gray-400 text-sm sm:text-base shadow-sm resize-none"
            rows="3"
            maxlength="300"
            placeholder="Edit description (optional)..."
          />
          <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full justify-center">
            <Button
              type="submit"
              class="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 py-2 font-semibold shadow"
            >
              Save
            </Button>
            <Button
              type="button"
              @click="setIsEditing(false)"
              class="bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-full px-6 py-2 font-semibold shadow"
            >
              Cancel
            </Button>
          </div>
        </form>

        <!-- View mode -->
        <template v-else>
          <div class="flex flex-col items-center gap-2 w-full">
            <h3 class="text-lg sm:text-xl font-semibold text-[#5B6097] text-center break-words max-w-full">
              {{ todo.todo }}
            </h3>
            <p v-if="todo.description" class="text-sm sm:text-base text-[#5B6097] text-center mt-2 break-words max-w-full">
              {{ todo.description }}
            </p>
            <span class="text-xs text-gray-400 mt-1">
              Added: {{ formatDate(todo.createdAt || '') || "Date not available" }}
            </span>
          </div>

          <!-- Status buttons -->
          <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center w-full justify-center">
            <Button
              :class="`rounded-full px-5 py-2 font-medium shadow transition ${
                status ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700'
              }`"
              :disabled="status"
              @click="handleStatusChange(true)"
            >
              Completed
            </Button>
            <Button
              :class="`rounded-full px-5 py-2 font-medium shadow transition ${
                !status ? 'bg-yellow-500 text-white' : 'bg-gray-200 text-gray-700'
              }`"
              :disabled="!status"
              @click="handleStatusChange(false)"
            >
              Pending
            </Button>
          </div>

          <!-- Edit and Delete buttons -->
          <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4 sm:mt-6 w-full justify-center">
            <Button
              @click="startEditing"
              class="px-6 sm:px-8 py-2 sm:py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold text-base sm:text-lg shadow transition"
            >
              Edit Todo
            </Button>
            <Button
              @click="handleDelete"
              class="px-6 sm:px-8 py-2 sm:py-3 bg-red-600 hover:bg-red-700 text-white rounded-full font-semibold text-base sm:text-lg shadow transition"
            >
              Delete
            </Button>
          </div>
        </template>
      </section>
    </div>

    <!-- Not found -->
    <div v-else class="text-center p-8">
      <h2 class="text-xl font-semibold text-[#5B6097] mb-4">Todo Not Found</h2>
      <p class="text-[#A3A3B9] mb-6">The todo you're looking for doesn't exist.</p>
      <router-link to="/" class="text-blue-600 hover:underline font-medium">
        ← Back to List
      </router-link>
    </div>
  </main>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useTodoStore } from '@/stores/todo'
import { fetchTodoById, updateTodo, deleteTodo } from '@/api/todo'
import type { Todo } from '@/types/todo'
import { formatDate } from '@/lib/utils'
import Button from '@/components/ui/Button.vue'
import Skeleton from '@/components/ui/Skeleton.vue'

const route = useRoute()
const router = useRouter()
const todoStore = useTodoStore()

const { isEditing, editingDescription, status, loading } = storeToRefs(todoStore)
const { setIsEditing, setEditingDescription, setStatus, setLoading } = todoStore

const todo = ref<Todo | null>(null)
const editingText = ref('')
const editInput = ref<HTMLInputElement>()

const todoId = Number(route.params.id)

// Load todo from localStorage
onMounted(async () => {
  setLoading(true)
  
  // Simulate loading delay
  setTimeout(async () => {
    try {
      const foundTodo = await fetchTodoById(todoId)
      
      if (foundTodo) {
        // Add createdAt if missing
        if (!foundTodo.createdAt) {
          foundTodo.createdAt = new Date().toISOString()
          // Update localStorage
          const storedTodos = JSON.parse(localStorage.getItem('todos') || '[]')
          const updatedTodos = storedTodos.map((t: Todo) =>
            t.id === todoId ? foundTodo : t
          )
          localStorage.setItem('todos', JSON.stringify(updatedTodos))
        }
        
        todo.value = foundTodo
        setStatus(foundTodo.completed)
      }
    } catch (error) {
      console.error('Error loading todo:', error)
    } finally {
      setLoading(false)
    }
  }, 1000)
})

const startEditing = () => {
  setIsEditing(true)
  editingText.value = todo.value?.todo || ''
  setEditingDescription(todo.value?.description || '')
  
  nextTick(() => {
    editInput.value?.focus()
  })
}

const handleSave = () => {
  if (!todo.value) return
  
  const storedTodos = JSON.parse(localStorage.getItem('todos') || '[]')
  const updatedTodos = storedTodos.map((t: Todo) =>
    t.id === todoId
      ? { ...t, todo: editingText.value, description: editingDescription.value }
      : t
  )
  localStorage.setItem('todos', JSON.stringify(updatedTodos))
  
  todo.value = {
    ...todo.value,
    todo: editingText.value,
    description: editingDescription.value
  }
  
  setIsEditing(false)
}

const handleStatusChange = (newStatus: boolean) => {
  if (!todo.value) return
  
  setStatus(newStatus)
  const storedTodos = JSON.parse(localStorage.getItem('todos') || '[]')
  const updatedTodos = storedTodos.map((t: Todo) =>
    t.id === todoId ? { ...t, completed: newStatus } : t
  )
  localStorage.setItem('todos', JSON.stringify(updatedTodos))
  todo.value = { ...todo.value, completed: newStatus }
}

const handleDelete = () => {
  const storedTodos = JSON.parse(localStorage.getItem('todos') || '[]')
  const updatedTodos = storedTodos.filter((t: Todo) => t.id !== todoId)
  localStorage.setItem('todos', JSON.stringify(updatedTodos))
  router.push('/')
}
</script>
