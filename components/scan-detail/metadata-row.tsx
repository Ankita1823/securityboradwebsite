interface MetadataRowProps {
  type: string
  targets: string
  startedAt: string
  credentials: number
  files: string
  checklists: string
}

export function MetadataRow({
  type,
  targets,
  startedAt,
  credentials,
  files,
  checklists,
}: MetadataRowProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      <div className="px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800">
        <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Scan Type</p>
        <p className="text-sm font-medium text-foreground mt-1">{type}</p>
      </div>

      <div className="px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800">
        <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Targets</p>
        <p className="text-sm font-medium text-foreground mt-1 truncate">{targets}</p>
      </div>

      <div className="px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800">
        <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Started At</p>
        <p className="text-sm font-medium text-foreground mt-1">{startedAt}</p>
      </div>

      <div className="px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800">
        <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Credentials</p>
        <p className="text-sm font-medium text-foreground mt-1">{credentials} Active</p>
      </div>

      <div className="px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800">
        <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Files</p>
        <p className="text-sm font-medium text-foreground mt-1">{files}</p>
      </div>

      <div className="px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800">
        <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Checklists</p>
        <p className="text-sm font-medium text-foreground mt-1">{checklists}</p>
      </div>
    </div>
  )
}
