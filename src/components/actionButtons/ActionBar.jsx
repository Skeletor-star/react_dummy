import { useDispatch, useSelector }  from 'react-redux'
import { Code2, Table2, Save, Play, RotateCcw } from 'lucide-react'
import { selectSelectedColumns, resetSidebar } from '../sidebar/redux/sidebarSlice'
import { selectFilterOptions, setGeneratedSql, setPreviewData, setIsGenerating, setIsPreviewing, resetFilterOptions } from '../filters/redux/filterOptionsSlice'
import { clearVendor } from '../filters/vendor/redux/vendorSlice'

function buildSQL(columns, whereClause, limit) {
  if (!columns.length) return ''

  // Get unique tables from selected columns
  const dbTables = [...new Map(columns.map(c => [c.dbTable, c.dbTable])).values()]

  const colLines = columns.map(c => `  ${c.columnLabel}`).join(',\n')

  // FROM — use dbTable directly (e.g. "edm.empl_group")
  let sql = `SELECT\n${colLines}\nFROM ${dbTables[0]}`

  // JOIN for multiple tables
  if (dbTables.length > 1) {
    dbTables.slice(1).forEach(t => {
      sql += `\nJOIN ${t} ON (...)`
    })
  }

  if (whereClause?.trim()) sql += `\n${whereClause.trim()}`
  sql += `\nLIMIT ${limit}`
  return sql
}

function generateMockRows(columns, count) {
  const fakers = {
    KEY: () => Math.floor(Math.random() * 999_999),
    ID:  () => `ID-${String(Math.floor(Math.random() * 9999)).padStart(5, '0')}`,
    NM:  () => ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia'][Math.floor(Math.random() * 6)],
    DT:  () => `2024-${String(Math.floor(Math.random() * 12) + 1).padStart(2,'0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2,'0')}`,
    CD:  () => ['A', 'B', 'C', 'X'][Math.floor(Math.random() * 4)],
    AMT: () => (Math.random() * 10000).toFixed(2),
    NBR: () => Math.floor(Math.random() * 99_999),
    IND: () => Math.random() > 0.5 ? 'Y' : 'N',
    NPI: () => String(Math.floor(Math.random() * 9_000_000_000) + 1_000_000_000),
  }
  return Array.from({ length: count }, () => {
    const row = {}
    columns.forEach(col => {
      const k = Object.keys(fakers).find(f => col.columnId.endsWith(f))
      row[col.columnId] = k ? fakers[k]() : `VAL_${Math.floor(Math.random() * 100)}`
    })
    return row
  })
}

export default function ActionBar({ isCustom = false }) {
  const dispatch   = useDispatch()
  const columns    = useSelector(selectSelectedColumns)
  const opts       = useSelector(selectFilterOptions)
  const hasColumns = columns.length > 0

  const onGenerate = async () => {
    dispatch(setIsGenerating(true))
    await new Promise(r => setTimeout(r, 500))
    dispatch(setGeneratedSql(buildSQL(columns, opts.whereClause, opts.numberOfRecords)))
    dispatch(setIsGenerating(false))
  }
  const onPreview = async () => {
    dispatch(setIsPreviewing(true))
    await new Promise(r => setTimeout(r, 800))
    dispatch(setPreviewData(generateMockRows(columns, opts.numberOfRecords)))
    dispatch(setIsPreviewing(false))
  }
  const onReset = () => { dispatch(resetFilterOptions()); dispatch(resetSidebar()); dispatch(clearVendor()) }

  const base    = 'flex items-center gap-2 px-4 py-2 rounded text-sm font-semibold transition-all'
  const outline = 'flex items-center gap-2 px-4 py-2 rounded text-sm font-medium border transition-all'
  const off     = 'opacity-50 cursor-not-allowed'

  return (
    <div className="flex items-center gap-2 flex-wrap py-1">
      {/* Generate SQL */}
      <button onClick={onGenerate} disabled={!hasColumns || opts.isGenerating}
        className={`${base} bg-sql hover:bg-amber-600 text-white shadow-sm ${(!hasColumns || opts.isGenerating) ? off : ''}`}>
        <Code2 size={14} />
        <span>{opts.isGenerating ? 'Generating...' : 'Generate SQL'}</span>
        {hasColumns && <span className="w-2 h-2 rounded-full bg-red-400 ml-0.5" />}
      </button>

      {/* Preview Data */}
      <button onClick={onPreview} disabled={!hasColumns || opts.isPreviewing}
        className={`${outline} border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300
                    hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-400
                    ${(!hasColumns || opts.isPreviewing) ? off : ''}`}>
        <Table2 size={14} />
        <span>{opts.isPreviewing ? 'Loading...' : 'Preview Data'}</span>
        {hasColumns && <span className="bg-brand text-white text-[10px] rounded-full px-1.5 py-0.5 font-bold leading-none">{opts.numberOfRecords}</span>}
      </button>

      {/* Save Extract */}
      <button disabled={!hasColumns}
        className={`${base} bg-brand hover:bg-brand-dark text-white shadow-sm ${!hasColumns ? off : ''}`}>
        <Save size={14} />Save Extract
      </button>

      {/* Run Job */}
      <button disabled={!hasColumns}
        className={`${outline} border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300
                    hover:bg-gray-50 dark:hover:bg-gray-800 ${!hasColumns ? off : ''}`}>
        <Play size={14} />Run Job
      </button>

      <div className="flex-1" />

      {/* Reset */}
      <button onClick={onReset}
        className="flex items-center gap-1.5 px-3 py-2 rounded text-sm font-medium bg-red-500 hover:bg-red-600 text-white transition-colors">
        <RotateCcw size={13} />Reset
      </button>
    </div>
  )
}
