import { type ScanStepType } from '@/lib/types'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StepTrackerProps {
  steps: ScanStepType[]
  currentStepIndex: number
  completedSteps: number[]
}

export function StepTracker({ steps, currentStepIndex, completedSteps }: StepTrackerProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between gap-2 md:gap-4 overflow-x-auto pb-2">
        {steps.map((step, index) => {
          const isCompleted = completedSteps.includes(index)
          const isActive = index === currentStepIndex
          const isPending = index > currentStepIndex

          return (
            <div key={step} className="flex items-center gap-2 md:gap-3 flex-shrink-0">
              {/* Step circle */}
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    'flex items-center justify-center w-10 h-10 rounded-full font-medium transition-colors border-2',
                    isCompleted && 'bg-primary/20 border-primary text-primary dark:bg-primary/30',
                    isActive && !isCompleted && 'bg-primary/10 border-primary text-primary dark:bg-primary/20',
                    isPending && 'bg-gray-200 border-gray-300 text-gray-500 dark:bg-gray-700 dark:border-gray-600',
                  )}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <span className="text-sm">{index + 1}</span>
                  )}
                </div>
                <span className="text-xs text-center mt-1 w-16 line-clamp-2 text-foreground">
                  {step}
                </span>
              </div>

              {/* Connector line */}
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    'flex-shrink-0 h-1 w-4 md:w-8 transition-colors',
                    isCompleted || (isActive && currentStepIndex > index)
                      ? 'bg-primary dark:bg-primary'
                      : 'bg-gray-300 dark:bg-gray-600',
                  )}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
