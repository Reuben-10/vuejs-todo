// Todo interface with proper typing
export interface Todo {
  id: number
  todo: string
  completed: boolean
  userId: number
  description?: string
  createdAt?: string
}

// API Response types
export interface TodosResponse {
  todos: Todo[]
  total: number
  skip: number
  limit: number
}

// Update todo parameters
export interface UpdateTodoParams {
  id: number
  todo?: string
  completed?: boolean
  description?: string
  userId?: number
}

// Create todo parameters
export interface CreateTodoParams {
  todo: string
}

// Type guard to check if something is a Todo
export const isTodo = (obj: unknown): obj is Todo => {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'id' in obj &&
    'todo' in obj &&
    'completed' in obj &&
    'userId' in obj &&
    typeof (obj as Todo).id === 'number' &&
    typeof (obj as Todo).todo === 'string' &&
    typeof (obj as Todo).completed === 'boolean' &&
    typeof (obj as Todo).userId === 'number'
  )
}