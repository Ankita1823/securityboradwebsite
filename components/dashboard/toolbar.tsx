'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'
import { Search, Filter, Columns3, Plus, Check } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
} from '@/components/ui/dropdown-menu'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface ToolbarProps {
  onSearch?: (query: string) => void
  onFilterChange?: (status: string) => void
  currentFilter?: string
  onColumnToggle?: (column: string) => void
  visibleColumns?: Record<string, boolean>
  onNewScan?: (scan: any) => void
}

export function Toolbar({ 
  onSearch, 
  onFilterChange, 
  currentFilter = 'ALL',
  onColumnToggle,
  visibleColumns = {},
  onNewScan 
}: ToolbarProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newScanData, setNewScanData] = useState({ name: '', type: 'Web Application Scan' })

  const handleSearch = (value: string) => {
    setSearchQuery(value)
    onSearch?.(value)
  }

  const handleCreateScan = () => {
    if (!newScanData.name.trim()) {
      toast.error('Please enter a scan name')
      return
    }
    onNewScan?.(newScanData)
    setIsDialogOpen(false)
    setNewScanData({ name: '', type: 'Web Application Scan' })
    toast.success('New scan started successfully')
  }

  const filterOptions = [
    { label: 'All Scans', value: 'ALL' },
    { label: 'Completed', value: 'COMPLETED' },
    { label: 'In Progress', value: 'IN_PROGRESS' },
    { label: 'Failed', value: 'FAILED' },
    { label: 'Scheduled', value: 'SCHEDULED' },
  ]

  const columnOptions = [
    { label: 'Scan Name', id: 'name' },
    { label: 'Type', id: 'type' },
    { label: 'Status', id: 'status' },
    { label: 'Progress', id: 'progress' },
    { label: 'Vulnerabilities', id: 'vulnerabilities' },
    { label: 'Last Scan', id: 'lastScan' },
  ]

  return (
    <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
      {/* Search */}
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          type="text"
          placeholder="Search scans by name or type…"
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          className="pl-10 bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800"
        />
      </div>

      {/* Action buttons */}
      <div className="flex gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="border-gray-200 dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filter: {filterOptions.find(f => f.value === currentFilter)?.label || 'All'}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {filterOptions.map((option) => (
              <DropdownMenuItem 
                key={option.value}
                onClick={() => onFilterChange?.(option.value)}
                className="flex items-center justify-between"
              >
                {option.label}
                {currentFilter === option.value && <Check className="h-4 w-4" />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="border-gray-200 dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <Columns3 className="h-4 w-4 mr-2" />
              Columns
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Toggle Columns</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {columnOptions.map((col) => (
              <DropdownMenuCheckboxItem
                key={col.id}
                checked={visibleColumns[col.id]}
                onCheckedChange={() => onColumnToggle?.(col.id)}
              >
                {col.label}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              size="sm"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Scan
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Create New Scan</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Name
                </Label>
                <Input
                  id="name"
                  value={newScanData.name}
                  onChange={(e) => setNewScanData(prev => ({ ...prev, name: e.target.value }))}
                  className="col-span-3"
                  placeholder="e.g. Production API Scan"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="type" className="text-right">
                  Type
                </Label>
                <Select 
                  value={newScanData.type} 
                  onValueChange={(v) => setNewScanData(prev => ({ ...prev, type: v }))}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select scan type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Web Application Scan">Web Application Scan</SelectItem>
                    <SelectItem value="Network Infrastructure Scan">Network Infrastructure Scan</SelectItem>
                    <SelectItem value="Cloud Security Audit">Cloud Security Audit</SelectItem>
                    <SelectItem value="API Security Test">API Security Test</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleCreateScan}>Create Scan</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
