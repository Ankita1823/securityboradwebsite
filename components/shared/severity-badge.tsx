import { type Severity } from '@/lib/types'
import { cn } from '@/lib/utils'

interface SeverityBadgeProps {
  severity: Severity
  size?: 'sm' | 'md' | 'lg'
  variant?: 'filled' | 'outline'
}

const severityConfig = {
  CRITICAL: {
    bg: 'bg-red-500/20 dark:bg-red-500/30',
    text: 'text-red-700 dark:text-red-300',
    border: 'border-red-500/50',
    dot: 'bg-red-500',
  },
  HIGH: {
    bg: 'bg-orange-500/20 dark:bg-orange-500/30',
    text: 'text-orange-700 dark:text-orange-300',
    border: 'border-orange-500/50',
    dot: 'bg-orange-500',
  },
  MEDIUM: {
    bg: 'bg-yellow-500/20 dark:bg-yellow-500/30',
    text: 'text-yellow-700 dark:text-yellow-300',
    border: 'border-yellow-500/50',
    dot: 'bg-yellow-500',
  },
  LOW: {
    bg: 'bg-green-500/20 dark:bg-green-500/30',
    text: 'text-green-700 dark:text-green-300',
    border: 'border-green-500/50',
    dot: 'bg-green-500',
  },
}

const sizeConfig = {
  sm: 'px-2 py-1 text-xs',
  md: 'px-3 py-1.5 text-sm',
  lg: 'px-4 py-2 text-base',
}

export function SeverityBadge({ severity, size = 'md', variant = 'filled' }: SeverityBadgeProps) {
  const config = severityConfig[severity]

  if (variant === 'outline') {
    return (
      <div
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full border',
          sizeConfig[size],
          config.text,
          config.border,
        )}
      >
        <div className={cn('rounded-full', config.dot, 'w-1.5 h-1.5')} />
        {severity.charAt(0).toUpperCase() + severity.slice(1).toLowerCase()}
      </div>
    )
  }

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full',
        sizeConfig[size],
        config.bg,
        config.text,
        'font-medium',
      )}
    >
      <div className={cn('rounded-full', config.dot, 'w-1.5 h-1.5')} />
      {severity.charAt(0).toUpperCase() + severity.slice(1).toLowerCase()}
    </div>
  )
}
