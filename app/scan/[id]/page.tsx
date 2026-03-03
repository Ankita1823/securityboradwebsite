'use client'

import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Sidebar } from '@/components/dashboard/sidebar'
import { ProgressSection } from '@/components/scan-detail/progress-section'
import { MetadataRow } from '@/components/scan-detail/metadata-row'
import { ConsolePanel } from '@/components/scan-detail/console-panel'
import { FindingLogPanel } from '@/components/scan-detail/finding-log-panel'
import { StatusBar } from '@/components/scan-detail/status-bar'
import { ThemeToggle } from '@/components/shared/theme-toggle'
import { getScanById, getFindingsByScanId, getLogEntriesByScanId, getScanStepsByScanId, statusBarMetrics } from '@/lib/mock-data'
import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { format } from 'date-fns'

export default function ScanDetailPage() {
  const params = useParams()
  const router = useRouter()
  const scanId = params.id as string

  // Get data
  const scan = getScanById(scanId)
  const findings = getFindingsByScanId(scanId)
  const logs = getLogEntriesByScanId(scanId)
  const steps = getScanStepsByScanId(scanId)

  if (!scan) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold text-foreground">Scan Not Found</h1>
          <p className="text-muted-foreground">The scan you're looking for doesn't exist.</p>
          <Button onClick={() => router.push('/dashboard')} className="mt-4">
            Back to Dashboard
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="ml-64 flex-1 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push('/dashboard')}
              className="rounded-lg"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-foreground">{scan.name}</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Last scanned {format(new Date(scan.lastScan), 'MMM d, yyyy HH:mm a')}
              </p>
            </div>
          </div>
          <ThemeToggle />
        </div>

        {/* Content Sections */}
        <div className="space-y-8">
          {/* Progress Section */}
          <section>
            <ProgressSection progress={scan.progress} steps={steps} />
          </section>

          {/* Metadata */}
          <section>
            <MetadataRow
              type={scan.type}
              targets="google.com"
              startedAt={format(new Date(scan.lastScan), 'MMM d, yyyy HH:mm a')}
              credentials={2}
              files="Control.pdf"
              checklists="40/350"
            />
          </section>

          {/* Console Panel */}
          <section>
            <ConsolePanel logs={logs} />
          </section>

          {/* Finding Log Panel */}
          <section>
            <FindingLogPanel findings={findings} />
          </section>
        </div>
      </main>

      {/* Status Bar (Fixed at bottom) */}
      <StatusBar metrics={statusBarMetrics} />
    </div>
  )
}
