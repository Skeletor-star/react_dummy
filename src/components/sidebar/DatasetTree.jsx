import { useDispatch, useSelector } from 'react-redux'
import { ChevronRight, ChevronDown, GripVertical, CheckSquare, Square, ChevronsUpDown } from 'lucide-react'
import { TABLES } from '../../payload/tableData'
import { toggleTable, toggleColumn, selectAllColumns, selectExpandedTables, selectIsColumnSelected, selectTableAllSelected } from './redux/sidebarSlice'

function ColumnRow({ tableId, column, tableLabel, dbTable }) {
  const dispatch   = useDispatch()
  const isSelected = useSelector(selectIsColumnSelected(tableId, column.id))
  const colPayload = { tableId, columnId: column.id, columnLabel: column.label, tableLabel, dbTable }
  function handleDragStart(e) {
    e.dataTransfer.setData('application/json', JSON.stringify(colPayload))
    e.dataTransfer.effectAllowed = 'copy'
  }
  return (
    <div draggable onDragStart={handleDragStart} onClick={() => dispatch(toggleColumn(colPayload))}
      title={`Drag or click to add ${column.label}`}
      className={`flex items-center gap-2 pl-4 pr-3 py-[5px] cursor-pointer group select-none transition-colors hover:bg-brand-50 dark:hover:bg-brand/10 ${isSelected ? 'bg-brand-50 dark:bg-brand/10' : ''}`}>
      <GripVertical size={11} className="text-gray-300 dark:text-gray-600 group-hover:text-brand shrink-0 drag-handle" />
      <span className="shrink-0">
        {isSelected ? <CheckSquare size={12} className="text-brand" /> : <Square size={12} className="text-gray-300 dark:text-gray-600 group-hover:text-gray-400" />}
      </span>
      <span className={`text-[11px] font-mono truncate leading-tight ${isSelected ? 'text-brand font-medium' : 'text-gray-600 dark:text-gray-400'}`}>{column.label}</span>
    </div>
  )
}

function TableRow({ table }) {
  const dispatch    = useDispatch()
  const isExpanded  = useSelector(selectExpandedTables)[table.id] || false
  const allSelected = useSelector(selectTableAllSelected(table.id))
  return (
    <div className="border-b border-gray-100 dark:border-gray-700/50 last:border-0">
      <div onClick={() => dispatch(toggleTable(table.id))}
        className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 group transition-colors">
        <span className="text-gray-400 dark:text-gray-500 group-hover:text-brand transition-colors shrink-0">
          {isExpanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
        </span>
        <span className="text-[10px] font-bold text-gray-300 dark:text-gray-600 border border-gray-200 dark:border-gray-600 rounded px-[3px] shrink-0 leading-none py-[1px]">⊞</span>
        <span className={`text-[12px] font-medium flex-1 truncate transition-colors ${isExpanded ? 'text-brand' : 'text-gray-700 dark:text-gray-300 group-hover:text-brand'}`}>{table.label}</span>
        <span className="text-[10px] bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 rounded-full px-1.5 py-0.5 shrink-0 font-mono">{table.columnCount}</span>
      </div>
      {isExpanded && (
        <div className="border-l-2 border-brand-100 dark:border-brand/20 ml-4 animate-slide-down">
          <div onClick={() => dispatch(selectAllColumns(table.id))}
            className="flex items-center gap-2 px-3 py-[6px] cursor-pointer hover:bg-brand-50 dark:hover:bg-brand/10 border-b border-gray-100 dark:border-gray-700/50 transition-colors">
            <ChevronsUpDown size={11} className="text-brand shrink-0" />
            <span className={`text-[10px] font-semibold uppercase tracking-wide ${allSelected ? 'text-brand' : 'text-brand/70'}`}>
              {allSelected ? `Deselect All (${table.columnCount})` : `Select All (${table.columnCount})`}
            </span>
          </div>
          {table.columns.map(col => (
            <ColumnRow key={col.id} tableId={table.id} column={col} tableLabel={table.label} dbTable={table.dbTable} />
          ))}
        </div>
      )}
    </div>
  )
}

export default function DatasetTree() {
  return <div>{TABLES.map(table => <TableRow key={table.id} table={table} />)}</div>
}
