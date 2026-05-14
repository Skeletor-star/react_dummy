// src/components/filters/where/ConditionBuilderDialog.jsx
// ─────────────────────────────────────────────────────────────
// Full visual SQL condition builder.
// Lets users build WHERE / GROUP BY / ORDER BY visually.
// On "Apply", generates the SQL string and writes to Redux.
// ─────────────────────────────────────────────────────────────
import { useState, useEffect } from 'react'
import { useSelector }         from 'react-redux'
import { X, Plus, Trash2, ChevronDown, Eye, AlertCircle } from 'lucide-react'
import { selectSelectedColumns } from '../../sidebar/redux/sidebarSlice'
import { TABLES }               from '../../../payload/tableData'

// ── All supported operators ───────────────────────────────
const OPERATORS = [
  { value: '=',           label: '= Equal to',          needsValue: true,  isRange: false, isMulti: false },
  { value: '!=',          label: '≠ Not equal to',       needsValue: true,  isRange: false, isMulti: false },
  { value: '>',           label: '> Greater than',       needsValue: true,  isRange: false, isMulti: false },
  { value: '<',           label: '< Less than',          needsValue: true,  isRange: false, isMulti: false },
  { value: '>=',          label: '≥ Greater or equal',   needsValue: true,  isRange: false, isMulti: false },
  { value: '<=',          label: '≤ Less or equal',      needsValue: true,  isRange: false, isMulti: false },
  { value: 'LIKE',        label: '~ Like / Contains',    needsValue: true,  isRange: false, isMulti: false },
  { value: 'NOT LIKE',    label: '⊄ Not Like',           needsValue: true,  isRange: false, isMulti: false },
  { value: 'IN',          label: '∈ In list',            needsValue: true,  isRange: false, isMulti: true  },
  { value: 'NOT IN',      label: '∉ Not in list',        needsValue: true,  isRange: false, isMulti: true  },
  { value: 'BETWEEN',     label: '↔ Between',            needsValue: true,  isRange: true,  isMulti: false },
  { value: 'IS NULL',     label: '∅ Is null',            needsValue: false, isRange: false, isMulti: false },
  { value: 'IS NOT NULL', label: '≠∅ Is not null',       needsValue: false, isRange: false, isMulti: false },
]

const CONNECTORS = ['AND', 'OR']
const ORDER_DIRS = ['ASC', 'DESC']

let _id = 1
const newId = () => _id++

// ── SQL generator ─────────────────────────────────────────
function buildSQL(conditions, groupBy, orderBy) {
  const parts = []

  // WHERE conditions
  if (conditions.some(c => c.field)) {
    const validConds = conditions.filter(c => c.field)
    const whereParts = validConds.map((cond, i) => {
      const prefix = i === 0 ? '' : `${cond.connector} `
      const { field, operator, value, valueB } = cond
      const op = OPERATORS.find(o => o.value === operator)

      if (!op?.needsValue) return `${prefix}${field} ${operator}`

      if (op.isRange) {
        return `${prefix}${field} BETWEEN '${value}' AND '${valueB}'`
      }
      if (op.isMulti) {
        const vals = value.split(',').map(v => {
          const t = v.trim()
          return isNaN(t) || t === '' ? `'${t}'` : t
        }).join(', ')
        return `${prefix}${field} ${operator} (${vals})`
      }
      if (operator === 'LIKE' || operator === 'NOT LIKE') {
        return `${prefix}${field} ${operator} '%${value}%'`
      }
      const quoted = isNaN(value) || value === '' ? `'${value}'` : value
      return `${prefix}${field} ${operator} ${quoted}`
    })
    if (whereParts.length) parts.push(`WHERE ${whereParts.join('\n      ')}`)
  }

  // GROUP BY
  if (groupBy.length) parts.push(`GROUP BY ${groupBy.join(', ')}`)

  // ORDER BY
  if (orderBy.length) {
    parts.push(`ORDER BY ${orderBy.map(o => `${o.field} ${o.dir}`).join(', ')}`)
  }

  return parts.join('\n')
}

// ── All available column names (from all 11 tables) ───────
const ALL_COLUMNS = TABLES.flatMap(t =>
  t.columns.map(c => ({ value: c.id, label: c.label, table: t.label }))
)

// ── Shared select style (light + dark) ───────────────────
const SEL = `w-full appearance-none border rounded px-2 py-1.5 text-xs
             bg-white dark:bg-gray-800 dark:text-gray-200
             border-gray-300 dark:border-gray-600
             focus:outline-none focus:border-brand`

// ── Single condition row ──────────────────────────────────
function ConditionRow({ cond, index, total, onChange, onRemove }) {
  const op = OPERATORS.find(o => o.value === cond.operator) || OPERATORS[0]

  return (
    <div className="space-y-2">
      {/* Connector (AND/OR) — shown for all rows except first */}
      {index > 0 && (
        <div className="flex items-center gap-2 pl-1">
          <div className="flex rounded overflow-hidden border border-gray-300 dark:border-gray-600 text-[10px] font-bold">
            {CONNECTORS.map(c => (
              <button
                key={c}
                onClick={() => onChange({ ...cond, connector: c })}
                className={`px-3 py-1 transition-colors
                  ${cond.connector === c
                    ? c === 'AND'
                      ? 'bg-brand text-white'
                      : 'bg-amber-500 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Condition row */}
      <div className="flex items-start gap-2 bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 rounded-lg p-2.5">

        {/* Field selector */}
        <div className="flex-1 min-w-0">
          <label className="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase mb-1 block">Field</label>
          <div className="relative">
            <select
              value={cond.field}
              onChange={e => onChange({ ...cond, field: e.target.value })}
              className={SEL + ' pr-6'}
            >
              <option value="">Select column...</option>
              {TABLES.map(t => (
                <optgroup key={t.id} label={t.label}>
                  {t.columns.map(c => (
                    <option key={c.id} value={c.id}>{c.label}</option>
                  ))}
                </optgroup>
              ))}
            </select>
            <ChevronDown size={10} className="absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Operator selector */}
        <div className="w-36 shrink-0">
          <label className="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase mb-1 block">Operator</label>
          <div className="relative">
            <select
              value={cond.operator}
              onChange={e => onChange({ ...cond, operator: e.target.value, value: '', valueB: '' })}
              className={SEL + ' pr-6'}
            >
              {OPERATORS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <ChevronDown size={10} className="absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Value input — hidden for IS NULL / IS NOT NULL */}
        {op.needsValue && (
          <div className={`${op.isRange ? 'w-48' : 'flex-1'} min-w-0 shrink-0`}>
            <label className="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase mb-1 block">
              {op.isMulti ? 'Values (comma separated)' : op.isRange ? 'From → To' : 'Value'}
            </label>

            {op.isRange ? (
              /* BETWEEN: two inputs */
              <div className="flex items-center gap-1">
                <input
                  type="text"
                  value={cond.value}
                  onChange={e => onChange({ ...cond, value: e.target.value })}
                  placeholder="From"
                  className="flex-1 border rounded px-2 py-1.5 text-xs bg-white dark:bg-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-600 focus:outline-none focus:border-brand"
                />
                <span className="text-gray-400 text-xs shrink-0">→</span>
                <input
                  type="text"
                  value={cond.valueB}
                  onChange={e => onChange({ ...cond, valueB: e.target.value })}
                  placeholder="To"
                  className="flex-1 border rounded px-2 py-1.5 text-xs bg-white dark:bg-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-600 focus:outline-none focus:border-brand"
                />
              </div>
            ) : (
              /* Single or multi value */
              <input
                type="text"
                value={cond.value}
                onChange={e => onChange({ ...cond, value: e.target.value })}
                placeholder={op.isMulti ? "GHI, HIP, EXL" : "Enter value..."}
                className="w-full border rounded px-2 py-1.5 text-xs bg-white dark:bg-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-600 focus:outline-none focus:border-brand"
              />
            )}
            {op.isMulti && (
              <p className="text-[9px] text-gray-400 mt-0.5">Separate multiple values with commas</p>
            )}
          </div>
        )}

        {/* Remove row button */}
        <button
          onClick={onRemove}
          disabled={total === 1}
          className="mt-5 p-1 text-gray-300 dark:text-gray-600 hover:text-red-500 dark:hover:text-red-400 transition-colors disabled:opacity-30 disabled:cursor-not-allowed shrink-0"
          title="Remove condition"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  )
}

// ── Main dialog component ─────────────────────────────────
export default function ConditionBuilderDialog({ onClose, onApply, initialSQL }) {
  const selectedColumns = useSelector(selectSelectedColumns)

  // ── Local state ────────────────────────────────────────
  const [conditions, setConditions] = useState([
    { id: newId(), connector: null, field: '', operator: '=', value: '', valueB: '' },
  ])
  const [groupBy,      setGroupBy]      = useState([])
  const [orderBy,      setOrderBy]      = useState([])
  const [groupByInput, setGroupByInput] = useState('')
  const [orderByField, setOrderByField] = useState('')
  const [orderByDir,   setOrderByDir]   = useState('ASC')
  const [activeTab,    setActiveTab]    = useState('where')  // 'where' | 'group' | 'order'

  // Generate live SQL preview
  const previewSQL = buildSQL(conditions, groupBy, orderBy)

  // ── Condition handlers ─────────────────────────────────
  const updateCondition = (id, updated) =>
    setConditions(cs => cs.map(c => c.id === id ? updated : c))

  const removeCondition = id =>
    setConditions(cs => cs.filter(c => c.id !== id))

  const addCondition = () =>
    setConditions(cs => [
      ...cs,
      { id: newId(), connector: 'AND', field: '', operator: '=', value: '', valueB: '' },
    ])

  // ── Group By handlers ──────────────────────────────────
  const addGroupBy = () => {
    if (groupByInput && !groupBy.includes(groupByInput)) {
      setGroupBy(g => [...g, groupByInput])
      setGroupByInput('')
    }
  }

  // ── Order By handlers ──────────────────────────────────
  const addOrderBy = () => {
    if (orderByField && !orderBy.find(o => o.field === orderByField)) {
      setOrderBy(o => [...o, { field: orderByField, dir: orderByDir }])
      setOrderByField('')
    }
  }

  // Close on Escape key
  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  const hasConditions = conditions.some(c => c.field)

  return (
    /* ── Backdrop ── */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      {/* ── Dialog box ── */}
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col border border-gray-200 dark:border-gray-700">

        {/* ── Header ── */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-700 shrink-0">
          <div>
            <h2 className="text-sm font-bold text-gray-800 dark:text-gray-100">Condition Builder</h2>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
              Build WHERE conditions, GROUP BY, and ORDER BY visually
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* ── Tabs ── */}
        <div className="flex border-b border-gray-200 dark:border-gray-700 px-5 shrink-0">
          {[
            { id: 'where', label: 'WHERE',    count: conditions.filter(c => c.field).length },
            { id: 'group', label: 'GROUP BY', count: groupBy.length },
            { id: 'order', label: 'ORDER BY', count: orderBy.length },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors
                ${activeTab === tab.id
                  ? 'border-brand text-brand'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none
                  ${activeTab === tab.id ? 'bg-brand text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ── Scrollable body ── */}
        <div className="flex-1 overflow-y-auto p-5">

          {/* ── WHERE tab ── */}
          {activeTab === 'where' && (
            <div className="space-y-3">
              <p className="text-[11px] text-gray-500 dark:text-gray-400">
                Build conditions that filter your data. Use AND to require both, OR to accept either.
              </p>

              {conditions.map((cond, i) => (
                <ConditionRow
                  key={cond.id}
                  cond={cond}
                  index={i}
                  total={conditions.length}
                  onChange={updated => updateCondition(cond.id, updated)}
                  onRemove={() => removeCondition(cond.id)}
                />
              ))}

              <button
                onClick={addCondition}
                className="flex items-center gap-1.5 text-xs font-medium text-brand hover:text-brand-dark
                           border border-dashed border-brand/40 hover:border-brand rounded-lg px-4 py-2
                           w-full justify-center transition-colors mt-1"
              >
                <Plus size={13} />
                Add Condition
              </button>
            </div>
          )}

          {/* ── GROUP BY tab ── */}
          {activeTab === 'group' && (
            <div className="space-y-4">
              <p className="text-[11px] text-gray-500 dark:text-gray-400">
                Group results by one or more columns. Use with aggregate functions (COUNT, SUM, etc.).
              </p>

              {/* Add field */}
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <label className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide block mb-1">
                    Add Column
                  </label>
                  <div className="relative">
                    <select
                      value={groupByInput}
                      onChange={e => setGroupByInput(e.target.value)}
                      className={SEL + ' pr-6'}
                    >
                      <option value="">Select column...</option>
                      {TABLES.map(t => (
                        <optgroup key={t.id} label={t.label}>
                          {t.columns.map(c => (
                            <option key={c.id} value={c.id}>{c.label}</option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    <ChevronDown size={10} className="absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>
                <button
                  onClick={addGroupBy}
                  disabled={!groupByInput}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-brand text-white text-xs rounded
                             disabled:opacity-40 disabled:cursor-not-allowed hover:bg-brand-dark transition-colors"
                >
                  <Plus size={12} /> Add
                </button>
              </div>

              {/* GROUP BY chips */}
              {groupBy.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {groupBy.map((col, i) => (
                    <div key={col} className="flex items-center gap-1.5 bg-brand-100 dark:bg-brand/20 border border-brand-200 dark:border-brand/40 text-brand rounded-lg px-3 py-1.5 text-xs font-mono">
                      <span className="text-brand/50 text-[9px] font-bold">{i + 1}</span>
                      {col}
                      <button onClick={() => setGroupBy(g => g.filter(c => c !== col))} className="text-brand/40 hover:text-red-500 ml-1">
                        <X size={10} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {groupBy.length === 0 && (
                <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500 border border-dashed border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <AlertCircle size={14} />
                  No GROUP BY columns added yet
                </div>
              )}
            </div>
          )}

          {/* ── ORDER BY tab ── */}
          {activeTab === 'order' && (
            <div className="space-y-4">
              <p className="text-[11px] text-gray-500 dark:text-gray-400">
                Sort results by one or more columns. First added = first sort priority.
              </p>

              {/* Add field */}
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <label className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide block mb-1">
                    Column
                  </label>
                  <div className="relative">
                    <select
                      value={orderByField}
                      onChange={e => setOrderByField(e.target.value)}
                      className={SEL + ' pr-6'}
                    >
                      <option value="">Select column...</option>
                      {TABLES.map(t => (
                        <optgroup key={t.id} label={t.label}>
                          {t.columns.map(c => (
                            <option key={c.id} value={c.id}>{c.label}</option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    <ChevronDown size={10} className="absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                {/* Direction */}
                <div>
                  <label className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide block mb-1">
                    Direction
                  </label>
                  <div className="flex rounded overflow-hidden border border-gray-300 dark:border-gray-600 text-xs font-bold">
                    {ORDER_DIRS.map(d => (
                      <button
                        key={d}
                        onClick={() => setOrderByDir(d)}
                        className={`px-3 py-1.5 transition-colors
                          ${orderByDir === d
                            ? 'bg-brand text-white'
                            : 'bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={addOrderBy}
                  disabled={!orderByField}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-brand text-white text-xs rounded
                             disabled:opacity-40 disabled:cursor-not-allowed hover:bg-brand-dark transition-colors"
                >
                  <Plus size={12} /> Add
                </button>
              </div>

              {/* ORDER BY chips */}
              {orderBy.length > 0 && (
                <div className="space-y-2">
                  {orderBy.map((item, i) => (
                    <div key={item.field} className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2">
                      <span className="text-[10px] font-bold text-gray-400">{i + 1}</span>
                      <span className="text-xs font-mono text-gray-700 dark:text-gray-200 flex-1">{item.field}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${item.dir === 'ASC' ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400' : 'bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400'}`}>
                        {item.dir}
                      </span>
                      <button onClick={() => setOrderBy(o => o.filter(x => x.field !== item.field))} className="text-gray-300 dark:text-gray-600 hover:text-red-500 transition-colors">
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {orderBy.length === 0 && (
                <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500 border border-dashed border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <AlertCircle size={14} />
                  No ORDER BY columns added yet
                </div>
              )}
            </div>
          )}
        </div>

        {/* ── SQL Preview ── */}
        {previewSQL && (
          <div className="px-5 pb-3 shrink-0">
            <div className="bg-gray-900 dark:bg-gray-950 rounded-lg overflow-hidden border border-gray-700">
              <div className="flex items-center gap-1.5 px-3 py-2 border-b border-gray-700">
                <Eye size={11} className="text-gray-400" />
                <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wide">SQL Preview</span>
              </div>
              <pre className="px-4 py-3 text-[11px] font-mono text-gray-200 leading-relaxed whitespace-pre-wrap">
                {previewSQL}
              </pre>
            </div>
          </div>
        )}

        {/* ── Footer buttons ── */}
        <div className="flex items-center justify-between px-5 py-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 shrink-0 rounded-b-xl">
          <p className="text-[10px] text-gray-400 dark:text-gray-500">
            {hasConditions || groupBy.length || orderBy.length
              ? 'Click Apply to write this SQL to the WHERE field'
              : 'Add at least one condition to generate SQL'}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded text-gray-600 dark:text-gray-300
                         hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => onApply(previewSQL)}
              disabled={!hasConditions && !groupBy.length && !orderBy.length}
              className="px-4 py-2 text-sm bg-brand hover:bg-brand-dark text-white rounded font-semibold
                         disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Apply Conditions
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
