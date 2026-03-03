import { type DashboardMetadata } from '@/lib/types'
import { formatDistanceToNow } from 'date-fns'

interface TopMetadataProps {
  metadata: DashboardMetadata
}

export function TopMetadata({ metadata }: TopMetadataProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
      <div className="px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800">
        <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Org</p>
        <p className="text-sm font-medium text-foreground mt-1">{metadata.org}</p>
      </div>

      <div className="px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800">
        <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Owner</p>
        <p className="text-sm font-medium text-foreground mt-1">{metadata.owner}</p>
      </div>

      <div className="px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800">
        <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Total Scans</p>
        <p className="text-sm font-medium text-foreground mt-1">{metadata.totalScans}</p>
      </div>

      <div className="px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800">
        <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Scheduled</p>
        <p className="text-sm font-medium text-foreground mt-1">{metadata.scheduled}</p>
      </div>

      <div className="px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800">
        <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Rescans</p>
        <p className="text-sm font-medium text-foreground mt-1">{metadata.rescans}</p>
      </div>

      <div className="px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800">
        <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Failed</p>
        <p className="text-sm font-medium text-foreground mt-1">{metadata.failedScans}</p>
      </div>

      <div className="px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800">
        <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Last Update</p>
        <p className="text-sm font-medium text-foreground mt-1">
          {formatDistanceToNow(new Date(metadata.lastUpdate), { addSuffix: true })}
        </p>
      </div>
    </div>
  )
}
