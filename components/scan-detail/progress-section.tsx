import { ProgressCircle } from '@/components/shared/progress-circle'
import { StepTracker } from '@/components/shared/step-tracker'
import { type ScanStep, type ScanStepType } from '@/lib/types'

interface ProgressSectionProps {
  progress: number
  steps: ScanStep[]
}

const stepTypes: ScanStepType[] = ['Spidering', 'Mapping', 'Testing', 'Validating', 'Reporting']

export function ProgressSection({ progress, steps }: ProgressSectionProps) {
  const completedIndices = steps
    .filter((step) => step.status === 'COMPLETED')
    .map((step) => stepTypes.indexOf(step.type))

  const currentStepIndex = steps.find((step) => step.status === 'IN_PROGRESS')
    ? stepTypes.indexOf(
        steps.find((step) => step.status === 'IN_PROGRESS')!.type,
      )
    : completedIndices.length

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Progress Circle */}
      <div className="flex items-center justify-center p-6 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-800">
        <ProgressCircle percentage={progress} size="lg" />
      </div>

      {/* Step Tracker */}
      <div className="flex flex-col justify-center p-6">
        <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-4">
          Scan Progress
        </h3>
        <StepTracker
          steps={stepTypes}
          currentStepIndex={currentStepIndex}
          completedSteps={completedIndices}
        />
      </div>
    </div>
  )
}
