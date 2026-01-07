'use client'

import { useState } from 'react'
import { Task } from '@/lib/api'
import TaskCard from './TaskCard'

interface TaskListProps {
  tasks: Task[]
  isLoading: boolean
  onEdit: (task: Task) => void
  onDelete: (id: number) => void
  onFilterChange?: (status: string | null) => void
}

export default function TaskList({
  tasks,
  isLoading,
  onEdit,
  onDelete,
  onFilterChange,
}: TaskListProps) {
  const [filterStatus, setFilterStatus] = useState<string | null>(null)

  const handleFilterChange = (status: string | null) => {
    setFilterStatus(status)
    onFilterChange?.(status)
  }

  const filteredTasks = filterStatus
    ? tasks.filter((task) => task.status === filterStatus)
    : tasks

  return (
    <div className="mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-gray-900">📋 Your Tasks</h2>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleFilterChange(null)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors text-sm ${
              filterStatus === null
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All ({tasks.length})
          </button>
          <button
            onClick={() => handleFilterChange('pending')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors text-sm ${
              filterStatus === 'pending'
                ? 'bg-yellow-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Pending ({tasks.filter((t) => t.status === 'pending').length})
          </button>
          <button
            onClick={() => handleFilterChange('in_progress')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors text-sm ${
              filterStatus === 'in_progress'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            In Progress ({tasks.filter((t) => t.status === 'in_progress').length})
          </button>
          <button
            onClick={() => handleFilterChange('completed')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors text-sm ${
              filterStatus === 'completed'
                ? 'bg-green-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Completed ({tasks.filter((t) => t.status === 'completed').length})
          </button>
        </div>
      </div>

      {isLoading && !tasks.length ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="h-32 bg-gray-200 rounded-lg animate-pulse"
              aria-hidden="true"
            />
          ))}
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-4xl mb-4">📭</p>
          <p className="text-gray-600 text-lg">
            {tasks.length === 0
              ? 'No tasks yet. Create one to get started!'
              : `No ${filterStatus} tasks to display.`}
          </p>
          {tasks.length > 0 && filterStatus && (
            <button
              onClick={() => handleFilterChange(null)}
              className="mt-4 btn-primary"
            >
              View All Tasks
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTasks.map((task, index) => (
            <div
              key={task.id}
              className="animate-fade-in"
              style={{
                animationDelay: `${index * 50}ms`,
              }}
            >
              <TaskCard
                task={task}
                onEdit={onEdit}
                onDelete={onDelete}
                isLoading={isLoading}
              />
            </div>
          ))}
        </div>
      )}

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        :global(.animate-fade-in) {
          animation: fade-in 0.3s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  )
}
