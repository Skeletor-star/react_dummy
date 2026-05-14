// src/components/sidebar/redux/sidebarSlice.js
// ─────────────────────────────────────────────────────────
// WHY REDUX FOR SIDEBAR?
//   The sidebar and main panel are siblings — neither is
//   inside the other. When user selects columns in sidebar,
//   the main panel needs to know. Redux lets BOTH read/write
//   the same state without passing props between them.
// ─────────────────────────────────────────────────────────
import { createSlice } from '@reduxjs/toolkit'
import { TABLES }      from '../../../payload/tableData'

const initialState = {
  activeLayout:    null,   // 'custom' | 'standard' | 'shared_risk' | 'shared_saving'
  activeQuickLink: null,   // 'help' | 'history'
  expandedLayouts: {},     // { standard: true, custom: false, ... }
  expandedTables:  {},     // { employer_group: true, ... }

  // Each selected column: { tableId, columnId, columnLabel, tableLabel, dbTable }
  selectedColumns: [],
}

const sidebarSlice = createSlice({
  name: 'sidebar',
  initialState,
  reducers: {

    // ── Layout navigation ──────────────────────────────
    setActiveLayout(state, { payload: layoutId }) {
      // If same layout clicked again → collapse it
      if (state.activeLayout === layoutId && state.expandedLayouts[layoutId]) {
        state.expandedLayouts[layoutId] = false
        state.activeLayout = null
      } else {
        state.activeLayout              = layoutId
        state.activeQuickLink           = null
        state.expandedLayouts[layoutId] = true
      }
    },

    setActiveQuickLink(state, { payload: linkId }) {
      state.activeQuickLink = linkId
      state.activeLayout    = null
      state.expandedLayouts = {}  // collapse all layouts
    },

    // ── Table tree ────────────────────────────────────
    toggleTable(state, { payload: tableId }) {
      state.expandedTables[tableId] = !state.expandedTables[tableId]
    },

    // ── Column selection ──────────────────────────────

    // Click individual column checkbox
    toggleColumn(state, { payload }) {
      const { tableId, columnId, columnLabel, tableLabel, dbTable } = payload
      const idx = state.selectedColumns.findIndex(
        c => c.tableId === tableId && c.columnId === columnId
      )
      if (idx >= 0) {
        state.selectedColumns.splice(idx, 1)         // deselect
      } else {
        state.selectedColumns.push({ tableId, columnId, columnLabel, tableLabel, dbTable })
      }
    },

    // Click "Select All" on a table header
    selectAllColumns(state, { payload: tableId }) {
      const table = TABLES.find(t => t.id === tableId)
      if (!table) return
      // Remove existing columns from this table first (toggle-off if all already selected)
      const existingCount = state.selectedColumns.filter(c => c.tableId === tableId).length
      if (existingCount === table.columns.length) {
        // All already selected → deselect all
        state.selectedColumns = state.selectedColumns.filter(c => c.tableId !== tableId)
      } else {
        // Add all missing columns
        state.selectedColumns = state.selectedColumns.filter(c => c.tableId !== tableId)
        table.columns.forEach(col => {
          state.selectedColumns.push({
            tableId,
            columnId:    col.id,
            columnLabel: col.label,
            tableLabel:  table.label,
            dbTable:     table.dbTable,
          })
        })
      }
    },

    // Drag & drop — column dragged from sidebar into drop zone
    addColumnByDrag(state, { payload }) {
      const { tableId, columnId, columnLabel, tableLabel, dbTable } = payload
      const alreadyAdded = state.selectedColumns.some(
        c => c.tableId === tableId && c.columnId === columnId
      )
      if (!alreadyAdded) {
        state.selectedColumns.push({ tableId, columnId, columnLabel, tableLabel, dbTable })
      }
    },

    // Remove a single chip from the drop zone
    removeColumn(state, { payload: { tableId, columnId } }) {
      state.selectedColumns = state.selectedColumns.filter(
        c => !(c.tableId === tableId && c.columnId === columnId)
      )
    },

    // Clear all selected columns
    clearAllColumns(state) {
      state.selectedColumns = []
    },

    // Full reset (used by Reset button)
    resetSidebar(state) {
      state.selectedColumns = []
      state.expandedTables  = {}
    },
  },
})

export const {
  setActiveLayout,
  setActiveQuickLink,
  toggleTable,
  toggleColumn,
  selectAllColumns,
  addColumnByDrag,
  removeColumn,
  clearAllColumns,
  resetSidebar,
} = sidebarSlice.actions

export default sidebarSlice.reducer

// ── Selectors ─────────────────────────────────────────────
// Reusable functions to read state. Always use these — never
// access state.sidebar.x directly in components.
export const selectActiveLayout    = s => s.sidebar.activeLayout
export const selectActiveQuickLink = s => s.sidebar.activeQuickLink
export const selectExpandedLayouts = s => s.sidebar.expandedLayouts
export const selectExpandedTables  = s => s.sidebar.expandedTables
export const selectSelectedColumns = s => s.sidebar.selectedColumns

// Checks if a specific column is selected (used in ColumnRow)
export const selectIsColumnSelected = (tableId, columnId) => s =>
  s.sidebar.selectedColumns.some(c => c.tableId === tableId && c.columnId === columnId)

// Checks if ALL columns of a table are selected (for Select All toggle state)
export const selectTableAllSelected = tableId => s => {
  const table = TABLES.find(t => t.id === tableId)
  if (!table) return false
  return table.columns.every(col =>
    s.sidebar.selectedColumns.some(c => c.tableId === tableId && c.columnId === col.id)
  )
}
