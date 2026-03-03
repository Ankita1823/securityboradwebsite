import { type ScanStatus } from '@/lib/types'
import { cn } from '@/lib/utils'

interface StatusChipProps {
  status: ScanStatus
  variant?: 'chip' | 'text'
}

const statusConfig = {
  COMPLETED: {
    bg: 'bg-green-500/20 dark:bg-green-500/30',
    text: 'text-green-700 dark:text-green-300',
    dot: 'bg-green-500',
    label: 'Completed',
  },
  IN_PROGRESS: {
    bg: 'bg-blue-500/20 dark:bg-blue-500/30',
    text: 'text-blue-700 dark:text-blue-300',
    dot: 'bg-blue-500',
    label: 'In Progress',
  },
  SCHEDULED: {
    bg: 'bg-gray-500/20 dark:bg-gray-500/30',
    text: 'text-gray-700 dark:text-gray-300',
    dot: 'bg-gray-500',
    label: 'Scheduled',
  },
  FAILED: {
    bg: 'bg-red-500/20 dark:bg-red-500/30',
    text: 'text-red-700 dark:text-red-300',
    dot: 'bg-red-500',
    label: 'Failed',
  },
}

export function StatusChip({ status, variant = 'chip' }: StatusChipProps) {
  const config = statusConfig[status]

  if (variant === 'text') {
    return <span className={cn('text-sm font-medium', config.text)}>{config.label}</span>
  }

  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium',
        config.bg,
        config.text,
      )}
    >
      <div className={cn('rounded-full', config.dot, 'w-2 h-2')} />
      {config.label}
    </div>
  )
}
