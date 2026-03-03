interface ProgressCircleProps {
  percentage: number
  size?: 'sm' | 'md' | 'lg'
}

const sizeConfig = {
  sm: { size: 80, strokeWidth: 4, fontSize: '14px' },
  md: { size: 120, strokeWidth: 6, fontSize: '18px' },
  lg: { size: 160, strokeWidth: 8, fontSize: '24px' },
}

export function ProgressCircle({ percentage, size = 'md' }: ProgressCircleProps) {
  const config = sizeConfig[size]
  const radius = (config.size - config.strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  return (
    <div className="flex flex-col items-center justify-center">
      <svg width={config.size} height={config.size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={config.size / 2}
          cy={config.size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={config.strokeWidth}
          className="text-gray-300 dark:text-gray-600"
        />
        {/* Progress circle */}
        <circle
          cx={config.size / 2}
          cy={config.size / 2}
          r={radius}
          fill="none"
          stroke="#0CC8A8"
          strokeWidth={config.strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-500"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span
          style={{ fontSize: config.fontSize }}
          className="font-bold text-foreground"
        >
          {percentage}%
        </span>
        <span className="text-xs text-muted-foreground">In Progress</span>
      </div>
    </div>
  )
}
