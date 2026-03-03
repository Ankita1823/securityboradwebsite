'use client'

import { useState, useRef, useEffect } from 'react'
import { type LogEntry } from '@/lib/types'
import { format } from 'date-fns'

interface ConsolePanelProps {
  logs: LogEntry[]
}

function highlightText(text: string) {
  // URLs in teal
  const urlRegex = /(\bhttps?:\/\/\S+|\b\/[\w\/\-]+)/g
  // Headers in orange
  const headerRegex = /([A-Z][a-zA-Z]*-[A-Z][a-zA-Z]*|X-[A-Za-z-]+):\s*/g
  // Severity keywords in red
  const severityRegex = /\b(SQL Injection|IDOR|XSS|XXE|CORS|CSRF|RCE|LFI|Path Traversal|Open Redirect|Authentication Bypass|Authorization|Injection|Vulnerability|Insecure|Weak)\b/gi

  let html = text
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  html = html.replace(urlRegex, '<span class="text-primary">$1</span>')
  html = html.replace(headerRegex, '<span class="text-orange-500">$1</span>')
  html = html.replace(severityRegex, '<span class="text-red-500">$1</span>')

  return html
}

export function ConsolePanel({ logs }: ConsolePanelProps) {
  const [activeTab, setActiveTab] = useState<'activity' | 'verification'>('activity')
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [logs])

  return (
    <div className="border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden bg-white dark:bg-gray-900">
      {/* Header */}
      <div className="border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Live Scan Console</h3>
          <p className="text-xs text-green-600 dark:text-green-400 mt-0.5 flex items-center gap-1.5">
            <span className="inline-flex h-2 w-2 rounded-full bg-green-600 dark:bg-green-400 animate-pulse" />
            Running…
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('activity')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              activeTab === 'activity'
                ? 'bg-primary/20 text-primary dark:bg-primary/30'
                : 'text-gray-600 dark:text-gray-400 hover:text-foreground'
            }`}
          >
            Activity Log
          </button>
          <button
            onClick={() => setActiveTab('verification')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              activeTab === 'verification'
                ? 'bg-primary/20 text-primary dark:bg-primary/30'
                : 'text-gray-600 dark:text-gray-400 hover:text-foreground'
            }`}
          >
            Verification Loops
          </button>
        </div>
      </div>

      {/* Console Output */}
      <div
        ref={scrollRef}
        className="bg-gray-950 dark:bg-black font-mono text-xs text-gray-300 dark:text-gray-400 overflow-y-auto max-h-96 p-4 space-y-1"
      >
        {logs.length === 0 ? (
          <p className="text-gray-500">No logs available</p>
        ) : (
          logs.map((log) => (
            <div key={log.id} className="flex gap-3">
              <span className="text-gray-600 dark:text-gray-700 flex-shrink-0">
                [{format(new Date(log.timestamp), 'HH:mm:ss')}]
              </span>
              <p
                className="flex-1 text-gray-300 dark:text-gray-400 break-words"
                dangerouslySetInnerHTML={{ __html: highlightText(log.message) }}
              />
            </div>
          ))
        )}
      </div>
    </div>
  )
}
