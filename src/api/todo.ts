import axios from 'axios'
import type { Todo, TodosResponse, UpdateTodoParams, CreateTodoParams } from '@/types/todo'

const LOCAL_KEY = 'todos'
const API_URL = 'https://dummyjson.com/todos'

// Fetch from API only once, then store in localStorage
export const fetchAllTodos = async (): Promise<Todo[]> => {
  try {
    // Check if we're in browser environment
    if (typeof window === 'undefined') {
      return []
    }
    
    const cached = localStorage.getItem(LOCAL_KEY)
    if (cached) {
      // If there is cached data, return it
      return JSON.parse(cached)
    } else {
      // If there is no cached data, fetch from API
      const response = await axios.get<TodosResponse>(API_URL)
      const todos = response.data.todos

      // Save the fetched todos to localStorage
      localStorage.setItem(LOCAL_KEY, JSON.stringify(todos))

      // Return the fetched todos
      return todos
    }
  } catch (error) {
    console.error('Error fetching todos:', error)
    // Return empty array instead of throwing
    return []
  }
}

export const fetchTodoById = async (id: string | number): Promise<Todo | null> => {
  try {
    // Check if we're in browser environment
    if (typeof window === 'undefined') {
      return null
    }
    
    const cached = localStorage.getItem(LOCAL_KEY)
    if (cached) {
      const todos: Todo[] = JSON.parse(cached)
      const todo = todos.find((todo) => todo.id === Number(id))
      if (todo) return todo
    }
    // Fallback to API if not in cache
    // const response = await axios.get(`${API_URL}/${id}`)
    // return response.data
    return null // Return null if todo not found
  } catch (error) {
    console.error('Error fetching todo by id:', error)
    return null // Return null on error
  }
}

export const createTodo = async ({ todo }: CreateTodoParams): Promise<Todo> => {
  // Check if we're in browser environment
  if (typeof window === 'undefined') {
    throw new Error('localStorage is not available')
  }
  
  const cached = localStorage.getItem('todos')
  const todos: Todo[] = cached ? JSON.parse(cached) : []
  
  // Find the highest Id 
  let highestId = 0
  for (const t of todos) {
    if (t.id > highestId) {
      highestId = t.id
    }
  }
  
  const newTodo: Todo = {
    id: highestId + 1, // Increment the highest ID
    todo,
    completed: false,
    userId: 1,
  }
  
  const updatedTodos = [newTodo, ...todos]
  localStorage.setItem('todos', JSON.stringify(updatedTodos))
  return newTodo
}

export const updateTodo = async (updatedTodo: UpdateTodoParams): Promise<Todo | null> => {
  // Check if we're in browser environment
  if (typeof window === 'undefined') {
    throw new Error('localStorage is not available')
  }
  
  const cached = localStorage.getItem(LOCAL_KEY)
  const todos: Todo[] = cached ? JSON.parse(cached) : []

  // Find the todo with the same id
  const index = todos.findIndex((todo) => todo.id === updatedTodo.id)

  if (index !== -1) {
    // Replace the old todo with the updated one
    todos[index] = { ...todos[index], ...updatedTodo }
    // Save the updated todos back to localStorage
    localStorage.setItem('todos', JSON.stringify(todos))
    // Return the updated todo
    return todos[index]
  } else {
    return null
  }
}

export const deleteTodo = async (id: number): Promise<Todo | null> => {
  // Check if we're in browser environment
  if (typeof window === 'undefined') {
    throw new Error('localStorage is not available')
  }
  
  const cached = localStorage.getItem(LOCAL_KEY)
  const todos: Todo[] = cached ? JSON.parse(cached) : []
  
  // Find the todo to delete
  const index = todos.findIndex((todo) => todo.id === id)
  if (index !== -1) {
    const [deletedTodo] = todos.splice(index, 1)
    localStorage.setItem(LOCAL_KEY, JSON.stringify(todos))
    return deletedTodo
  } else {
    return null
  }
}