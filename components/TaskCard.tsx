'use client'

import { Task } from '@/lib/api'

interface TaskCardProps {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (id: number) => void
  isLoading: boolean
}

const statusEmoji = {
  pending: '⏳',
  in_progress: '🔄',
  completed: '✅',
}

const statusColor = {
  pending: 'badge-pending',
  in_progress: 'badge-in_progress',
  completed: 'badge-completed',
}

const statusLabel = {
  pending: 'Pending',
  in_progress: 'In Progress',
  completed: 'Completed',
}

export default function TaskCard({ task, onEdit, onDelete, isLoading }: TaskCardProps) {
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id!)
    }
  }

  return (
    <div className="card group border-l-4 border-blue-500 hover:border-blue-600 transition-all duration-200">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 break-words line-clamp-2">{task.title}</h3>
          <p className="text-sm text-gray-600 mt-1">
            ID: <span className="font-mono bg-gray-100 px-2 py-0.5 rounded text-xs">#{task.id}</span>
          </p>
        </div>
        <div className={`badge ${statusColor[task.status]} whitespace-nowrap`}>
          <span className="mr-1">{statusEmoji[task.status]}</span>
          {statusLabel[task.status]}
        </div>
      </div>

      {task.description && (
        <p className="text-gray-600 text-sm mb-4 line-clamp-3 break-words">{task.description}</p>
      )}

      <div className="flex items-center justify-between text-xs text-gray-500 mb-4 pt-4 border-t border-gray-100">
        <div>
          <p>Created: {new Date(task.created_at!).toLocaleDateString()}</p>
          {task.updated_at && task.updated_at !== task.created_at && (
            <p>Updated: {new Date(task.updated_at).toLocaleDateString()}</p>
          )}
        </div>
      </div>

      <div className="flex gap-2 pt-4 border-t border-gray-100">
        <button
          onClick={() => onEdit(task)}
          disabled={isLoading}
          className="flex-1 btn-secondary disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          aria-label={`Edit task ${task.id}`}
        >
          ✏️ Edit
        </button>
        <button
          onClick={handleDelete}
          disabled={isLoading}
          className="flex-1 btn-danger disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          aria-label={`Delete task ${task.id}`}
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  )
}
