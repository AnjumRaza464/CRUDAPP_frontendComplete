import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export interface Task {
  id?: number
  title: string
  description?: string
  status: 'pending' | 'in_progress' | 'completed'
  created_at?: string
  updated_at?: string
}

export interface TaskSummary {
  total: number
  pending: number
  in_progress: number
  completed: number
}

// Task endpoints
export const taskAPI = {
  // Create a new task
  create: async (task: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => {
    const response = await api.post<Task>('/tasks', task)
    return response.data
  },

  // Get all tasks
  getAll: async (skip = 0, limit = 10, status?: string) => {
    const params = new URLSearchParams()
    params.append('skip', skip.toString())
    params.append('limit', limit.toString())
    if (status) params.append('status', status)

    const response = await api.get<Task[]>('/tasks', { params })
    return response.data
  },

  // Get a single task
  getById: async (id: number) => {
    const response = await api.get<Task>(`/tasks/${id}`)
    return response.data
  },

  // Update a task
  update: async (id: number, task: Partial<Task>) => {
    const response = await api.put<Task>(`/tasks/${id}`, task)
    return response.data
  },

  // Delete a task
  delete: async (id: number) => {
    await api.delete(`/tasks/${id}`)
  },

  // Get task summary
  getSummary: async () => {
    const response = await api.get<TaskSummary>('/tasks/status/summary')
    return response.data
  },
}

// Health check
export const healthCheck = async () => {
  try {
    const response = await api.get('/health')
    return response.data
  } catch (error) {
    return null
  }
}

export default api
