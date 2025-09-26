import { ref } from 'vue'
import { defineStore } from 'pinia'

// Filter types for type safety
export type FilterType = 'all' | 'completed' | 'pending'

export const useTodoStore = defineStore('todo', () => {
  // State (equivalent to Zustand state)
  const page = ref(1)
  const searchTerm = ref('')
  const newTodo = ref('')
  const showAddModal = ref(false)
  const filter = ref<FilterType>('all')
  const editingId = ref<number | null>(null)
  const editingText = ref('')
  const modalInput = ref('')
  const showSkeleton = ref(true)
  const isEditing = ref(false)
  const editingDescription = ref('')
  const status = ref(false)
  const loading = ref(true)

  // Actions (equivalent to Zustand setters)
  function setPage(newPage: number) {
    page.value = newPage
  }

  function setSearchTerm(term: string) {
    searchTerm.value = term
  }

  function setNewTodo(todo: string) {
    newTodo.value = todo
  }

  function setShowAddModal(show: boolean) {
    showAddModal.value = show
  }

  function setFilter(newFilter: FilterType) {
    filter.value = newFilter
  }

  function setEditingId(id: number | null) {
    editingId.value = id
  }

  function setEditingText(text: string) {
    editingText.value = text
  }

  function setModalInput(input: string) {
    modalInput.value = input
  }

  function setShowSkeleton(show: boolean) {
    showSkeleton.value = show
  }

  function setIsEditing(val: boolean) {
    isEditing.value = val
  }

  function setEditingDescription(desc: string) {
    editingDescription.value = desc
  }

  function setStatus(val: boolean) {
    status.value = val
  }

  function setLoading(val: boolean) {
    loading.value = val
  }

  return {
    // State
    page,
    searchTerm,
    newTodo,
    showAddModal,
    filter,
    editingId,
    editingText,
    modalInput,
    showSkeleton,
    isEditing,
    editingDescription,
    status,
    loading,
    // Actions
    setPage,
    setSearchTerm,
    setNewTodo,
    setShowAddModal,
    setFilter,
    setEditingId,
    setEditingText,
    setModalInput,
    setShowSkeleton,
    setIsEditing,
    setEditingDescription,
    setStatus,
    setLoading,
  }
})