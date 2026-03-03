'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Sidebar } from '@/components/dashboard/sidebar'
import { TopMetadata } from '@/components/dashboard/top-metadata'
import { SeverityCards } from '@/components/dashboard/severity-cards'
import { ScanTable } from '@/components/dashboard/scan-table'
import { Toolbar } from '@/components/dashboard/toolbar'
import { ThemeToggle } from '@/components/shared/theme-toggle'
import { dashboardMetadata, scans } from '@/lib/mock-data'
import { type Scan } from '@/lib/types'

export default function DashboardPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [allScans, setAllScans] = useState<Scan[]>(scans)
  const [statusFilter, setStatusFilter] = useState<string>('ALL')
  const [visibleColumns, setVisibleColumns] = useState<Record<string, boolean>>({
    name: true,
    type: true,
    status: true,
    progress: true,
    vulnerabilities: true,
    lastScan: true,
    action: true
  })

  // Filter scans based on search query and status
  const filteredScans = useMemo(() => {
    let filtered = allScans
    
    if (statusFilter !== 'ALL') {
      filtered = filtered.filter(scan => scan.status === statusFilter)
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (scan) =>
          scan.name.toLowerCase().includes(query) ||
          scan.type.toLowerCase().includes(query),
      )
    }
    return filtered
  }, [allScans, searchQuery, statusFilter])

  const handleNewScan = (newScan: Partial<Scan>) => {
    const scan: Scan = {
      id: (allScans.length + 1).toString(),
      name: newScan.name || 'New Scan',
      status: 'IN_PROGRESS',
      type: newScan.type || 'Web Application Scan',
      progress: 0,
      vulnerabilities: { critical: 0, high: 0, medium: 0, low: 0 },
      lastScan: new Date().toISOString(),
      ...newScan
    }
    setAllScans([scan, ...allScans])
  }

  const handleScanClick = (scan: Scan) => {
    router.push(`/scan/${scan.id}`)
  }

  // Severity cards data
  const severityCardsData = [
    { label: 'Critical', count: 86, trend: 2, color: 'red' as const },
    { label: 'High', count: 16, trend: 0.9, color: 'orange' as const },
    { label: 'Medium', count: 26, trend: -0.9, color: 'yellow' as const },
    { label: 'Low', count: 16, trend: 0.9, color: 'green' as const },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="ml-64 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <ThemeToggle />
        </div>

        {/* Content Sections */}
        <div className="space-y-8">
          {/* Top Metadata */}
          <section>
            <TopMetadata metadata={dashboardMetadata} />
          </section>

          {/* Severity Cards */}
          <section>
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-foreground">Vulnerability Summary</h2>
            </div>
            <SeverityCards cards={severityCardsData} />
          </section>

          {/* Scans Section */}
          <section>
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Recent Scans</h2>
              <Toolbar 
                onSearch={setSearchQuery}
                onFilterChange={setStatusFilter}
                currentFilter={statusFilter}
                onColumnToggle={(col) => setVisibleColumns(prev => ({ ...prev, [col]: !prev[col] }))}
                visibleColumns={visibleColumns}
                onNewScan={handleNewScan}
              />
            </div>
            <ScanTable 
              scans={filteredScans} 
              onScanClick={handleScanClick} 
              visibleColumns={visibleColumns}
            />
          </section>
        </div>
      </main>
    </div>
  )
}
