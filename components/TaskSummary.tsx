'use client'

import { TaskSummary } from '@/lib/api'

interface TaskSummaryProps {
  data: TaskSummary
  isLoading: boolean
}

export default function TaskSummaryCards({ data, isLoading }: TaskSummaryProps) {
  const summaryItems = [
    {
      label: 'Total Tasks',
      value: data?.total || 0,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-700',
      icon: '📋',
    },
    {
      label: 'Pending',
      value: data?.pending || 0,
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      textColor: 'text-yellow-700',
      icon: '⏳',
    },
    {
      label: 'In Progress',
      value: data?.in_progress || 0,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-700',
      icon: '🔄',
    },
    {
      label: 'Completed',
      value: data?.completed || 0,
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      textColor: 'text-green-700',
      icon: '✅',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {summaryItems.map((item, index) => (
        <div
          key={index}
          className={`${item.bgColor} border ${item.borderColor} rounded-lg p-6 transition-all duration-300 hover:shadow-md transform hover:-translate-y-1`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-2">{item.label}</p>
              {isLoading ? (
                <div className="h-8 w-16 bg-gray-200 rounded animate-pulse" />
              ) : (
                <p className={`text-3xl font-bold ${item.textColor}`}>{item.value}</p>
              )}
            </div>
            <span className="text-4xl opacity-50">{item.icon}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
