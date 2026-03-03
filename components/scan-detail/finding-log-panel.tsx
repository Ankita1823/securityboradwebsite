import { type Finding } from '@/lib/types'
import { SeverityBadge } from '@/components/shared/severity-badge'
import { format } from 'date-fns'

interface FindingLogPanelProps {
  findings: Finding[]
}

export function FindingLogPanel({ findings }: FindingLogPanelProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-foreground">Finding Log</h3>

      {findings.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No findings discovered in this scan</p>
        </div>
      ) : (
        <div className="space-y-3">
          {findings.map((finding) => (
            <div
              key={finding.id}
              className="border border-gray-200 dark:border-gray-800 rounded-lg p-4 hover:border-gray-300 dark:hover:border-gray-700 transition-colors bg-white dark:bg-gray-900"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <SeverityBadge severity={finding.severity} size="sm" variant="filled" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground text-sm line-clamp-2">
                      {finding.title}
                    </h4>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground flex-shrink-0">
                  {format(new Date(finding.timestamp), 'HH:mm:ss')}
                </p>
              </div>

              {/* Endpoint */}
              <p className="text-xs text-primary font-mono mb-2">
                {finding.endpoint}
              </p>

              {/* Description */}
              <p className="text-xs text-muted-foreground line-clamp-2">
                {finding.description}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
