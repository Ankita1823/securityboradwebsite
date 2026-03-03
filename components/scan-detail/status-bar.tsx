import { type StatusBarMetrics } from '@/lib/types'
import { VulnerabilityBadge } from '@/components/shared/vulnerability-badge'

interface StatusBarProps {
  metrics: StatusBarMetrics
}

export function StatusBar({ metrics }: StatusBarProps) {
  return (
    <div className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 px-6 py-4">
      <div className="flex flex-wrap items-center justify-between gap-6">
        {/* Left metrics */}
        <div className="flex items-center gap-6">
          <div>
            <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
              Sub-agents
            </p>
            <p className="text-lg font-bold text-foreground mt-1">{metrics.subAgents}</p>
          </div>

          <div className="w-px h-8 bg-gray-300 dark:bg-gray-700" />

          <div>
            <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
              Parallel Executions
            </p>
            <p className="text-lg font-bold text-foreground mt-1">{metrics.parallelExecutions}</p>
          </div>

          <div className="w-px h-8 bg-gray-300 dark:bg-gray-700" />

          <div>
            <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
              Operations
            </p>
            <p className="text-lg font-bold text-foreground mt-1">{metrics.operations}</p>
          </div>
        </div>

        {/* Right severity counts */}
        <div className="flex items-center gap-4">
          <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Severity</p>
          <div className="flex gap-2">
            <div className="text-center">
              <VulnerabilityBadge
                count={metrics.severityCounts.critical}
                severity="critical"
                variant="count"
              />
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Critical</p>
            </div>
            <div className="text-center">
              <VulnerabilityBadge
                count={metrics.severityCounts.high}
                severity="high"
                variant="count"
              />
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">High</p>
            </div>
            <div className="text-center">
              <VulnerabilityBadge
                count={metrics.severityCounts.medium}
                severity="medium"
                variant="count"
              />
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Medium</p>
            </div>
            <div className="text-center">
              <VulnerabilityBadge
                count={metrics.severityCounts.low}
                severity="low"
                variant="count"
              />
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Low</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
