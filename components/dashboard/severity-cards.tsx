import { TrendingDown, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SeverityCard {
  label: string
  count: number
  trend: number
  color: 'red' | 'orange' | 'yellow' | 'green'
}

interface SeverityCardsProps {
  cards: SeverityCard[]
}

const colorConfig = {
  red: {
    bg: 'bg-red-50 dark:bg-red-500/10',
    border: 'border-red-200 dark:border-red-500/20',
    text: 'text-red-600 dark:text-red-400',
    count: 'text-red-900 dark:text-red-200',
    trend: 'text-red-700 dark:text-red-300',
  },
  orange: {
    bg: 'bg-orange-50 dark:bg-orange-500/10',
    border: 'border-orange-200 dark:border-orange-500/20',
    text: 'text-orange-600 dark:text-orange-400',
    count: 'text-orange-900 dark:text-orange-200',
    trend: 'text-orange-700 dark:text-orange-300',
  },
  yellow: {
    bg: 'bg-yellow-50 dark:bg-yellow-500/10',
    border: 'border-yellow-200 dark:border-yellow-500/20',
    text: 'text-yellow-600 dark:text-yellow-400',
    count: 'text-yellow-900 dark:text-yellow-200',
    trend: 'text-yellow-700 dark:text-yellow-300',
  },
  green: {
    bg: 'bg-green-50 dark:bg-green-500/10',
    border: 'border-green-200 dark:border-green-500/20',
    text: 'text-green-600 dark:text-green-400',
    count: 'text-green-900 dark:text-green-200',
    trend: 'text-green-700 dark:text-green-300',
  },
}

export function SeverityCards({ cards }: SeverityCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const config = colorConfig[card.color]
        const isPositive = card.trend > 0

        return (
          <div
            key={card.label}
            className={cn(
              'rounded-lg border p-6 transition-colors',
              config.bg,
              config.border,
            )}
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className={cn('text-sm font-medium', config.text)}>
                {card.label}
              </h3>
            </div>

            <div className="space-y-3">
              <p className={cn('text-3xl font-bold', config.count)}>
                {card.count}
              </p>

              <div className="flex items-center gap-2">
                {isPositive ? (
                  <TrendingUp className={cn('h-4 w-4', config.trend)} />
                ) : (
                  <TrendingDown className={cn('h-4 w-4', config.trend)} />
                )}
                <span className={cn('text-sm font-semibold', config.trend)}>
                  {isPositive ? '+' : '-'}{Math.abs(card.trend)}%
                </span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
