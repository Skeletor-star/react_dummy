import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { X, Columns, Info } from 'lucide-react'
import { selectSelectedColumns, addColumnByDrag, removeColumn, clearAllColumns } from '../../sidebar/redux/sidebarSlice'

export default function SelectedColumns() {
  const dispatch   = useDispatch()
  const columns    = useSelector(selectSelectedColumns)
  const [isDragOver, setIsDragOver] = useState(false)

  const onDragOver  = e => { e.preventDefault(); setIsDragOver(true) }
  const onDragLeave = () => setIsDragOver(false)
  const onDrop      = e => {
    e.preventDefault(); setIsDragOver(false)
    try { dispatch(addColumnByDrag(JSON.parse(e.dataTransfer.getData('application/json')))) } catch {}
  }

  const byTable = columns.reduce((acc, col) => {
    if (!acc[col.tableLabel]) acc[col.tableLabel] = []
    acc[col.tableLabel].push(col)
    return acc
  }, {})

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-gray-600 dark:text-gray-300 flex items-center gap-1.5">
          <Columns size={12} className="text-brand" />Selected Columns
          {columns.length > 0 && <span className="bg-brand text-white text-[10px] rounded-full px-1.5 py-0.5 font-bold leading-none">{columns.length}</span>}
        </label>
        {columns.length > 0 && (
          <button onClick={() => dispatch(clearAllColumns())} className="text-[10px] text-red-400 hover:text-red-600 hover:underline transition-colors">Clear All</button>
        )}
      </div>
      <div onDragOver={onDragOver} onDragLeave={onDragLeave} onDrop={onDrop}
        className={`min-h-[110px] border-2 border-dashed rounded-lg p-3 transition-all duration-150
          ${isDragOver ? 'border-brand bg-brand-50/70 dark:bg-brand/10 scale-[1.005]'
            : columns.length === 0 ? 'border-gray-300 dark:border-gray-600 bg-gray-50/50 dark:bg-gray-800/20'
            : 'border-brand-100 dark:border-brand/20 bg-white dark:bg-gray-800/20'}`}>
        {columns.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-20 gap-2 text-center pointer-events-none">
            <div className="w-9 h-9 rounded-full border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center">
              <Columns size={15} className="text-gray-300 dark:text-gray-600" />
            </div>
            <p className="text-xs text-gray-400 dark:text-gray-500 max-w-xs leading-relaxed">
              {isDragOver ? '✨ Drop column here!' : 'Drag columns from sidebar, or click a column checkbox to add it here'}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {Object.entries(byTable).map(([tableLabel, cols]) => (
              <div key={tableLabel}>
                <p className="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1.5">{tableLabel}</p>
                <div className="flex flex-wrap gap-1.5">
                  {cols.map(col => (
                    <span key={`${col.tableId}-${col.columnId}`}
                      className="inline-flex items-center gap-1 bg-brand-100 dark:bg-brand/20 text-brand text-[11px] font-mono rounded px-2 py-0.5 border border-brand-200 dark:border-brand/30">
                      {col.columnLabel}
                      <button onClick={() => dispatch(removeColumn({ tableId: col.tableId, columnId: col.columnId }))}
                        className="text-brand/50 hover:text-red-500 transition-colors ml-0.5"><X size={10} /></button>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {columns.length === 0 && (
        <div className="flex items-start gap-1.5 text-[10px] text-gray-400 dark:text-gray-500">
          <Info size={11} className="shrink-0 mt-[1px]" />
          <span>Select columns from at least 2 datasets to configure join conditions</span>
        </div>
      )}
    </div>
  )
}
