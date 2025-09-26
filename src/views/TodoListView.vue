<template>
  <section class="flex flex-col items-center justify-center mx-auto w-full min-h-screen">
    <!-- Add Todo Modal -->
    <div 
      v-if="showAddModal" 
      class="fixed inset-0 z-50 flex items-center justify-center bg-[#00000033] backdrop-blur-sm"
      @click.self="setShowAddModal(false)"
    >
      <div class="bg-[#FEFEFB] dark:bg-[#1E1E1E] rounded-[44px] shadow-2xl p-6 sm:p-8 w-[90vw] max-w-md flex flex-col items-center border border-[#FDBF46] dark:border-[#53462b]">
        <img
          src="/assets/quill_todo.svg"
          alt="Add Todo"
          class="w-10 h-10 sm:w-12 sm:h-12 mb-3"
        />
        <h2 class="text-xl sm:text-2xl font-bold text-[#5B6097] mb-2">
          Add New Todo
        </h2>
        <p class="text-[#A3A3B9] mb-4 text-center text-sm sm:text-base">
          Write something you want to accomplish today!
        </p>
        <input
          v-model="modalInput"
          type="text"
          class="w-full py-2 sm:py-3 px-3 sm:px-4 border border-[#A3A3B9] rounded-[49.41px] focus:outline-none focus:border-[#FDBF46] mb-4 text-[#5B6097] bg-[#FEFEFB] placeholder-[#A3A3B9] dark:bg-transparent dark:text-[#FEFEFB]"
          placeholder="Enter todo..."
          maxlength="100"
          @keyup.enter="addTodo"
        />
        <div class="flex gap-2 sm:gap-4 mt-2">
          <Button
            class="bg-green-500 hover:bg-green-600 text-white rounded-[1406.64px] w-[80px] sm:w-[92px] h-[38px] sm:h-[42px] font-semibold shadow"
            @click="addTodo"
          >
            Add
          </Button>
          <Button
            class="bg-gray-200 hover:bg-gray-300 text-[#5B6097] rounded-[1406.64px] w-[80px] sm:w-[92px] h-[38px] sm:h-[42px] font-semibold shadow"
            @click="setShowAddModal(false)"
          >
            Cancel
          </Button>
        </div>
      </div>
    </div>

    <!-- Filter Status Header -->
    <div class="flex items-center px-4 -mt-6 sm:px-8 py-8 sm:py-12 w-full max-w-2xl sm:max-w-4xl">
      <button 
        v-if="filter === 'all'"
        class="all-button items-center flex z-10 flex-1 justify-center font-semibold text-base sm:text-lg py-3 sm:py-4 px-6 sm:px-8 rounded-[44px] cursor-default"
        style="min-width: 110px"
      >
        all
      </button>
      <button 
        v-if="filter === 'pending'"
        class="pending-button items-center flex z-10 flex-1 justify-center font-semibold text-base sm:text-lg py-3 sm:py-4 px-6 sm:px-8 rounded-[44px] cursor-default"
        style="min-width: 110px"
      >
        pending
      </button>
      <button 
        v-if="filter === 'completed'"
        class="completed-button items-center flex z-10 flex-1 justify-center font-semibold text-base sm:text-lg py-3 sm:py-4 px-6 sm:px-8 rounded-[44px] cursor-default"
        style="min-width: 110px"
      >
        completed
      </button>
      <div class="line"></div>
    </div>

    <!-- Search Results Count -->
    <p 
      v-if="searchTerm" 
      class="-mt-6 sm:-mt-8 mb-4 font-medium text-[#5B6097] text-sm sm:text-base"
    >
      {{ filteredTodos.length }} found out of {{ allTodos?.length || 0 }}
    </p>

    <!-- Todo List -->
    <div class="w-full flex flex-col items-center" style="min-height: 900px">
      <!-- Loading state -->
      <div v-if="isLoading" class="space-y-4 w-full max-w-2xl sm:max-w-3xl">
        <Skeleton 
          v-for="i in 5" 
          :key="i"
          class="h-[70px] sm:h-[85px] rounded-[44px]" 
        />
      </div>

      <!-- Todo items -->
      <div
        v-for="todo in paginatedTodos"
        :key="todo.id"
        class="w-full max-w-2xl sm:max-w-3xl min-h-[70px] sm:min-h-[85px] flex items-center gap-4 sm:gap-8 border rounded-[44px] text-[#A3A3B9] px-4 sm:px-8 py-2 mb-4 bg-white dark:bg-[#1E1E1E]"
      >
        <!-- Edit mode -->
        <template v-if="editingId === todo.id">
          <!-- ID and circle -->
          <div class="flex items-center gap-2 w-[50px] sm:w-[70px]">
            <img
              src="/assets/circle.svg"
              alt=""
              class="w-5 h-5 sm:w-6 sm:h-6 mt-2"
            />
            <p class="font-medium text-[15px] sm:text-[16px] mt-0.5">
              {{ todo.id }}
            </p>
          </div>

          <!-- Edit form -->
          <form
            @submit.prevent="handleUpdate(todo)"
            class="flex gap-2 justify-center mt-1.5 flex-1"
          >
            <input
              v-model="editingText"
              class="py-2 sm:py-3 px-2 sm:px-3 border border-[#A3A3B9] rounded-[49.41px] focus:outline-none w-full bg-white dark:bg-transparent text-[#5B6097] dark:text-[#FEFEFB]"
              autofocus
            />

            <button
              type="submit"
              class="text-[#FEFEFB] rounded-[1406.64px] w-[70px] sm:w-[92px] h-[38px] sm:h-[42px] bg-green-500 mt-1"
            >
              Save
            </button>
            <button
              type="button"
              @click="setEditingId(null)"
              class="bg-gray-300 text-[#FEFEFB] rounded-[1406.64px] w-[70px] sm:w-[92px] h-[38px] sm:h-[42px] mt-1"
            >
              Cancel
            </button>
          </form>
        </template>

        <!-- Read mode -->
        <template v-else>
          <!-- ID and circle -->
          <div class="flex items-center gap-2 w-[50px] sm:w-[70px]">
            <img
              src="/assets/circle.svg"
              alt=""
              class="w-5 h-5 sm:w-6 sm:h-6 mt-2"
            />
            <p class="font-medium text-[15px] sm:text-[16px] mt-0.5">
              {{ todo.id }}
            </p>
          </div>

          <!-- Todo text -->
          <div class="flex-1 flex items-center min-w-0">
            <p class="truncate text-[15px] sm:text-[16px] font-medium text-[#5B6097] dark:text-[#FEFEFB]">
              {{ truncateText(todo.todo) || "No description" }}
            </p>
          </div>

          <!-- Status button -->
          <div class="w-[80px] sm:w-[120px] flex justify-center">
            <Button
              :class="`w-[70px] sm:w-[100px] ${todo.completed ? 'completed-button' : 'pending-button'}`"
              @click="toggleTodoStatus(todo)"
            >
              {{ todo.completed ? "Completed" : "Pending" }}
            </Button>
          </div>

          <!-- View icon -->
          <div class="w-[30px] sm:w-[40px] flex justify-center">
            <router-link 
              :to="`/todos/${todo.id}`" 
              class="text-blue-500 hover:scale-115 duration-300 transition-transform"
            >
              <Icon 
                icon="mdi:eye-outline" 
                width="20" 
                height="20" 
                class="sm:w-6 sm:h-6"
                style="color: #00BFFF"
              />
            </router-link>
          </div>

          <!-- Edit icon + Delete button -->
          <div class="flex items-center gap-3 sm:gap-4 w-[90px] sm:w-[120px] justify-end">
            <button
              type="button"
              class="text-[#5B6097] hover:scale-115 transition-transform duration-300"
              @click="startEditing(todo)"
              aria-label="Edit todo"
              title="Edit"
            >
              <Icon icon="mdi:pencil-outline" width="20" height="20" class="sm:w-6 sm:h-6 dark:text-[#E5E6FF]" />
            </button>
            <img
              src="/assets/trash.svg"
              alt=""
              class="cursor-pointer w-5 h-5 sm:w-6 sm:h-6 hover:scale-115 duration-300 transition-transform"
              @click="deleteTodoItem(todo.id)"
            />
          </div>
        </template>
      </div>

      <!-- Pagination -->
      <div class="flex justify-between mt-4 items-center w-full max-w-2xl sm:max-w-3xl mb-5 px-4 sm:px-0">
        <button
          :disabled="page === 1"
          class="completed-button disabled:opacity-50 text-sm sm:text-base"
          @click="setPage(page - 1)"
        >
          Prev
        </button>
        <span class="text-[15px] sm:text-[16px] font-medium text-[#5B6097]">
          Page {{ page }} of {{ totalPages }} {{ isFetching ? '(Fetching...)' : '' }}
        </span>
        <button
          :disabled="page === totalPages"
          class="pending-button disabled:opacity-50 text-sm sm:text-base"
          @click="setPage(page + 1)"
        >
          Next
        </button>
      </div>
    </div>

    <!-- Error Boundary Test Button -->
    <div class="flex justify-center my-4">
      <Button
        class="bg-[#F2706D] hover:bg-red-600 text-white rounded-[44px] px-10 py-3 font-semibold shadow"
        @click="$router.push('/error-boundary')"
      >
        Open Error Boundary Page
      </Button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { Icon } from '@iconify/vue'

import { useTodoStore } from '@/stores/todo'
import { fetchAllTodos, createTodo, updateTodo, deleteTodo } from '@/api/todo'
import type { Todo } from '@/types/todo'
import { truncateText } from '@/lib/utils'
import Button from '@/components/ui/Button.vue'
import Skeleton from '@/components/ui/Skeleton.vue'

// Store
const todoStore = useTodoStore()
const {
  page,
  searchTerm,
  showAddModal,
  filter,
  modalInput,
} = storeToRefs(todoStore)

const {
  setPage,
  setShowAddModal,
  setModalInput,
  setShowSkeleton,
} = todoStore

// Vue Query
const queryClient = useQueryClient()

const { data: allTodos, isLoading, isFetching } = useQuery({
  queryKey: ['all-todos'],
  queryFn: fetchAllTodos,
})

const createMutation = useMutation({
  mutationFn: createTodo,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['all-todos'] })
    setModalInput('')
  },
})

const updateMutation = useMutation({
  mutationFn: updateTodo,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['all-todos'] })
  },
})

const deleteMutation = useMutation({
  mutationFn: deleteTodo,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['all-todos'] })
  },
})

// Inline edit state
const editingId = ref<number | null>(null)
const editingText = ref('')

const startEditing = (todo: Todo) => {
  editingId.value = todo.id
  editingText.value = todo.todo ?? ''
}

const setEditingId = (id: number | null) => {
  editingId.value = id
}

const handleUpdate = (todo: Todo) => {
  const next = editingText.value.trim()
  if (next.length === 0) {
    // no empty updates, just cancel
    editingId.value = null
    return
  }
  updateMutation.mutate({
    id: todo.id,
    todo: next,
    completed: todo.completed,
    // Preserve userId if present
    userId: (todo as Todo & { userId?: number }).userId,
  })
  editingId.value = null
}

// Computed
const limit = 10

const filteredTodos = computed(() => {
  if (!allTodos.value) return []
  return (allTodos.value as Todo[]).filter((todo: Todo) => {
    return todo &&
      typeof todo.todo === 'string' &&
      todo.todo.toLowerCase().includes(searchTerm.value.toLowerCase()) &&
      (filter.value === 'all' ||
        (filter.value === 'completed' && todo.completed) ||
        (filter.value === 'pending' && !todo.completed))
  })
})

const totalPages = computed(() => Math.ceil(filteredTodos.value.length / limit) || 1)

const paginatedTodos = computed(() => {
  return filteredTodos.value.slice((page.value - 1) * limit, page.value * limit)
})

// Methods
const addTodo = () => {
  if (modalInput.value.trim()) {
    createMutation.mutate({ todo: modalInput.value })
    setShowAddModal(false)
  }
}

const toggleTodoStatus = (todo: Todo) => {
  updateMutation.mutate({
    id: todo.id,
    completed: !todo.completed,
  })
}

const deleteTodoItem = (id: number) => {
  deleteMutation.mutate(id)
}

// Lifecycle
onMounted(() => {
  const timer = setTimeout(() => setShowSkeleton(false), 1000)
  return () => clearTimeout(timer)
})
</script>