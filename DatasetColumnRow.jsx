// src/components/sidebar/DatasetColumnRow.jsx
import { useDispatch, useSelector } from 'react-redux'
import { GripVertical, CheckSquare, Square } from 'lucide-react'
import {
  toggleColumn,
  selectIsColumnSelected,
} from './redux/sidebarSlice'

// Props received from DatasetTree:
//   column      — { id, label }  (from your API response)
//   tableId     — string
//   tableLabel  — string (display name of the table)
//   dbTable     — string (full DB table name, e.g. "bronze_legacy_edm.empl_group")
export default function DatasetColumnRow({ column, tableId, tableLabel, dbTable }) {
  const dispatch   = useDispatch()
  const isSelected = useSelector(selectIsColumnSelected(tableId, column.id))

  // ── Payload shape — must match sidebarSlice + SelectedColumns ──
  const colPayload = {
    tableId,
    columnId:    column.id,
    columnLabel: column.label,
    tableLabel,
    dbTable,
  }

  // ── Drag handler — packs column data into the drag event ──
  // SelectedColumns.jsx reads this in its onDrop handler
  function handleDragStart(e) {
    e.dataTransfer.setData('application/json', JSON.stringify(colPayload))
    e.dataTransfer.effectAllowed = 'copy'
  }

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onClick={() => dispatch(toggleColumn(colPayload))}
      title={`Click or drag to add ${column.label}`}
      className={`
        flex items-center gap-2 px-3 py-[5px] cursor-pointer group
        select-none transition-colors
        hover:bg-purple-50
        ${isSelected ? 'bg-purple-50' : ''}
      `}
    >
      {/* Grip icon — visual hint that row is draggable */}
      <GripVertical
        size={11}
        className="text-gray-300 group-hover:text-purple-400 shrink-0 cursor-grab active:cursor-grabbing"
      />

      {/* Checkbox icon — shows selection state */}
      <span className="shrink-0">
        {isSelected
          ? <CheckSquare size={12} className="text-purple-700" />
          : <Square      size={12} className="text-gray-300 group-hover:text-gray-400" />
        }
      </span>

      {/* Column name */}
      <span className={`
        text-[11px] font-mono truncate leading-tight
        ${isSelected ? 'text-purple-700 font-medium' : 'text-gray-600'}
      `}>
        {column.label}
      </span>
    </div>
  )
}
