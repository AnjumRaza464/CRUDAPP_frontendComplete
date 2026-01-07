'use client'

import { useEffect, useState } from 'react'
import Header from '@/components/Header'
import TaskSummaryCards from '@/components/TaskSummary'
import TaskForm from '@/components/TaskForm'
import TaskList from '@/components/TaskList'
import EditTaskModal from '@/components/EditTaskModal'
import { taskAPI, Task, TaskSummary } from '@/lib/api'

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [summary, setSummary] = useState<TaskSummary | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isSummaryLoading, setIsSummaryLoading] = useState(true)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [error, setError] = useState('')

  // Fetch tasks and summary
  const fetchTasks = async () => {
    setIsLoading(true)
    try {
      const data = await taskAPI.getAll(0, 50)
      setTasks(data)
      setError('')
    } catch (err) {
      setError('Failed to load tasks')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const fetchSummary = async () => {
    setIsSummaryLoading(true)
    try {
      const data = await taskAPI.getSummary()
      setSummary(data)
    } catch (err) {
      console.error('Failed to load summary', err)
    } finally {
      setIsSummaryLoading(false)
    }
  }

  // Initial load
  useEffect(() => {
    fetchTasks()
    fetchSummary()

    // Refresh every 30 seconds
    const interval = setInterval(() => {
      fetchTasks()
      fetchSummary()
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  // Create task handler
  const handleCreateTask = async (task: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => {
    setIsLoading(true)
    try {
      await taskAPI.create(task)
      await fetchTasks()
      await fetchSummary()
    } catch (err) {
      setError('Failed to create task')
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  // Edit task handler
  const handleEditTask = (task: Task) => {
    setEditingTask(task)
    setIsEditModalOpen(true)
  }

  // Update task handler
  const handleUpdateTask = async (id: number, updates: Partial<Task>) => {
    setIsLoading(true)
    try {
      await taskAPI.update(id, updates)
      await fetchTasks()
      await fetchSummary()
      setIsEditModalOpen(false)
      setEditingTask(null)
    } catch (err) {
      setError('Failed to update task')
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  // Delete task handler
  const handleDeleteTask = async (id: number) => {
    setIsLoading(true)
    try {
      await taskAPI.delete(id)
      await fetchTasks()
      await fetchSummary()
    } catch (err) {
      setError('Failed to delete task')
    } finally {
      setIsLoading(false)
    }
  }

  // Filter tasks handler
  const handleFilterChange = async (status: string | null) => {
    setIsLoading(true)
    try {
      if (status) {
        const data = await taskAPI.getAll(0, 50, status)
        setTasks(data)
      } else {
        await fetchTasks()
      }
      setError('')
    } catch (err) {
      setError('Failed to filter tasks')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 animate-shake">
            ❌ {error}
          </div>
        )}

        {/* Summary cards */}
        {summary && <TaskSummaryCards data={summary} isLoading={isSummaryLoading} />}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left column - Create form */}
          <div className="lg:col-span-1">
            <TaskForm onSubmit={handleCreateTask} isLoading={isLoading} />
          </div>

          {/* Right column - Task list */}
          <div className="lg:col-span-2">
            <TaskList
              tasks={tasks}
              isLoading={isLoading}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onFilterChange={handleFilterChange}
            />
          </div>
        </div>
      </main>

      {/* Edit modal */}
      <EditTaskModal
        isOpen={isEditModalOpen}
        task={editingTask}
        onClose={() => {
          setIsEditModalOpen(false)
          setEditingTask(null)
        }}
        onSubmit={handleUpdateTask}
        isLoading={isLoading}
      />

      <style jsx>{`
        @keyframes shake {
          0%,
          100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-5px);
          }
          75% {
            transform: translateX(5px);
          }
        }

        :global(.animate-shake) {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  )
}
