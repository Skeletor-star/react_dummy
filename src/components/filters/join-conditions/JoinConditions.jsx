import { useSelector }           from 'react-redux'
import { Info, GitMerge }        from 'lucide-react'
import { selectSelectedColumns } from '../../sidebar/redux/sidebarSlice'

export default function JoinConditions() {
  const columns = useSelector(selectSelectedColumns)
  const tables  = [...new Map(columns.map(c => [c.tableLabel, { label: c.tableLabel }])).values()]
  const canJoin = tables.length >= 2

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <GitMerge size={13} className="text-brand" />
        <label className="text-xs font-semibold text-gray-700 dark:text-gray-200 uppercase tracking-wide">Join Conditions</label>
      </div>

      {!canJoin && (
        <div className="flex items-center gap-2.5 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
          <Info size={14} className="text-blue-500 shrink-0" />
          <p className="text-xs text-blue-600 dark:text-blue-400">
            Select columns from at least <strong>2 datasets</strong> to configure join conditions.
          </p>
        </div>
      )}

      {canJoin && (
        <div className="space-y-2">
          {tables.slice(0, -1).map((leftTable, i) => {
            const rightTable = tables[i + 1]
            const leftCols   = columns.filter(c => c.tableLabel === leftTable.label)
            const rightCols  = columns.filter(c => c.tableLabel === rightTable.label)
            return (
              <div key={`${leftTable.label}-${rightTable.label}`}
                className="flex items-center gap-2 flex-wrap bg-brand-50 dark:bg-brand/10
                           border border-brand-200 dark:border-brand/30 rounded-lg px-3 py-2.5">
                <span className="text-xs font-mono font-semibold text-brand">{leftTable.label}</span>
                <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">JOIN</span>
                <span className="text-xs font-mono font-semibold text-brand">{rightTable.label}</span>
                <span className="text-xs text-gray-400 dark:text-gray-500 font-medium ml-auto">ON</span>
                <select className="text-xs border border-brand-200 dark:border-brand/30 rounded px-2 py-1
                                   bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200
                                   focus:outline-none focus:border-brand">
                  <option value="">Key from {leftTable.label}...</option>
                  {leftCols.map(c => <option key={c.columnId} value={c.columnId}>{c.columnLabel}</option>)}
                </select>
                <span className="text-gray-400 dark:text-gray-500 text-sm font-bold">=</span>
                <select className="text-xs border border-brand-200 dark:border-brand/30 rounded px-2 py-1
                                   bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200
                                   focus:outline-none focus:border-brand">
                  <option value="">Key from {rightTable.label}...</option>
                  {rightCols.map(c => <option key={c.columnId} value={c.columnId}>{c.columnLabel}</option>)}
                </select>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
