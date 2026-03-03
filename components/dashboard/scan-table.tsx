'use client'

import Link from 'next/link'
import { type Scan } from '@/lib/types'
import { StatusChip } from '@/components/shared/status-chip'
import { VulnerabilityBadge } from '@/components/shared/vulnerability-badge'
import { formatDistanceToNow } from 'date-fns'
import { ArrowRight } from 'lucide-react'

interface ScanTableProps {
  scans: Scan[]
  onScanClick?: (scan: Scan) => void
  visibleColumns?: Record<string, boolean>
}

export function ScanTable({ scans, onScanClick, visibleColumns = {} }: ScanTableProps) {
  const handleRowClick = (scan: Scan) => {
    onScanClick?.(scan)
  }

  const isVisible = (columnId: string) => visibleColumns[columnId] !== false

  return (
    <div className="space-y-4">
      <div className="border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden bg-white dark:bg-gray-900">
        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
              <tr>
                {isVisible('name') && (
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Scan Name
                  </th>
                )}
                {isVisible('type') && (
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Type
                  </th>
                )}
                {isVisible('status') && (
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Status
                  </th>
                )}
                {isVisible('progress') && (
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Progress
                  </th>
                )}
                {isVisible('vulnerabilities') && (
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Vulnerabilities
                  </th>
                )}
                {isVisible('lastScan') && (
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Last Scan
                  </th>
                )}
                {isVisible('action') && (
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Action
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {scans.map((scan) => (
                <tr
                  key={scan.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer"
                  onClick={() => handleRowClick(scan)}
                >
                  {isVisible('name') && (
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="text-sm font-medium text-foreground">{scan.name}</p>
                    </td>
                  )}
                  {isVisible('type') && (
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="text-sm text-muted-foreground">{scan.type}</p>
                    </td>
                  )}
                  {isVisible('status') && (
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusChip status={scan.status} />
                    </td>
                  )}
                  {isVisible('progress') && (
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="w-32">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary transition-all"
                              style={{ width: `${scan.progress}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-muted-foreground w-8 text-right">
                            {scan.progress}%
                          </span>
                        </div>
                      </div>
                    </td>
                  )}
                  {isVisible('vulnerabilities') && (
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex gap-1.5">
                        <VulnerabilityBadge
                          count={scan.vulnerabilities.critical}
                          severity="critical"
                          variant="count"
                        />
                        <VulnerabilityBadge
                          count={scan.vulnerabilities.high}
                          severity="high"
                          variant="count"
                        />
                        <VulnerabilityBadge
                          count={scan.vulnerabilities.medium}
                          severity="medium"
                          variant="count"
                        />
                        <VulnerabilityBadge
                          count={scan.vulnerabilities.low}
                          severity="low"
                          variant="count"
                        />
                      </div>
                    </td>
                  )}
                  {isVisible('lastScan') && (
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="text-sm text-muted-foreground">
                        {formatDistanceToNow(new Date(scan.lastScan), { addSuffix: true })}
                      </p>
                    </td>
                  )}
                  {isVisible('action') && (
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <Link
                        href={`/scan/${scan.id}`}
                        className="inline-flex items-center justify-center w-10 h-10 rounded-lg hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors text-primary"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden divide-y divide-gray-200 dark:divide-gray-800">
          {scans.map((scan) => (
            <Link
              key={scan.id}
              href={`/scan/${scan.id}`}
              onClick={(e) => {
                if (e.ctrlKey || e.metaKey) return
                e.preventDefault()
                handleRowClick(scan)
              }}
              className="block p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-foreground">{scan.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">{scan.type}</p>
                  </div>
                  <StatusChip status={scan.status} variant="text" />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary"
                        style={{ width: `${scan.progress}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-muted-foreground">{scan.progress}%</span>
                  </div>

                  <div className="flex gap-1 flex-wrap">
                    <VulnerabilityBadge
                      count={scan.vulnerabilities.critical}
                      severity="critical"
                      variant="count"
                    />
                    <VulnerabilityBadge
                      count={scan.vulnerabilities.high}
                      severity="high"
                      variant="count"
                    />
                    <VulnerabilityBadge
                      count={scan.vulnerabilities.medium}
                      severity="medium"
                      variant="count"
                    />
                    <VulnerabilityBadge
                      count={scan.vulnerabilities.low}
                      severity="low"
                      variant="count"
                    />
                  </div>
                </div>

                <p className="text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(scan.lastScan), { addSuffix: true })}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <p className="text-sm text-muted-foreground">Showing {scans.length} of 100 Scans</p>
    </div>
  )
}
