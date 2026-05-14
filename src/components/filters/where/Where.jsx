import { useState }                from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Sparkles, SlidersHorizontal } from 'lucide-react'
import { setWhereClause, selectFilterOptions } from '../redux/filterOptionsSlice'
import { WHERE_SUGGESTIONS }       from '../../../constants'
import ConditionBuilderDialog      from './ConditionBuilderDialog'

export default function Where() {
  const dispatch              = useDispatch()
  const value                 = useSelector(selectFilterOptions).whereClause
  const [showSuggest, setShowSuggest] = useState(false)
  const [showBuilder, setShowBuilder] = useState(false)

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
          WHERE <span className="text-gray-400 dark:text-gray-500 font-normal">(optional)</span>
        </label>
        <div className="flex items-center gap-2">
          <button
            onClick={() => { setShowBuilder(true); setShowSuggest(false) }}
            className="flex items-center gap-1 text-[11px] font-medium text-brand bg-brand-50 dark:bg-brand/10 hover:bg-brand-100 dark:hover:bg-brand/20 border border-brand-200 dark:border-brand/30 px-2.5 py-1 rounded transition-colors"
          >
            <SlidersHorizontal size={11} />Build Conditions
          </button>
          <button
            onClick={() => { setShowSuggest(s => !s); setShowBuilder(false) }}
            className="flex items-center gap-1 text-[11px] text-gray-500 dark:text-gray-400 hover:text-brand transition-colors"
          >
            <Sparkles size={11} />Auto-suggest
          </button>
        </div>
      </div>

      {showSuggest && (
        <div className="border border-brand-200 dark:border-brand/30 rounded-lg bg-white dark:bg-gray-800 shadow-md overflow-hidden animate-slide-down">
          {WHERE_SUGGESTIONS.map(s => (
            <button key={s} onClick={() => { dispatch(setWhereClause(s)); setShowSuggest(false) }}
              className="block w-full text-left px-3 py-2 text-xs font-mono hover:bg-brand-50 dark:hover:bg-brand/10 border-b border-gray-100 dark:border-gray-700 last:border-0 text-gray-700 dark:text-gray-300 hover:text-brand transition-colors">
              {s}
            </button>
          ))}
        </div>
      )}

      <textarea
        value={value}
        onChange={e => dispatch(setWhereClause(e.target.value))}
        placeholder="e.g. WHERE PAID_DT >= '2024-01-01' AND GRP_ID IN ('GHI', 'HIP')"
        rows={3}
        className="border border-gray-300 dark:border-gray-600 rounded px-3 py-2 text-sm font-mono
                   bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200
                   focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand/20
                   resize-none transition-colors placeholder:text-gray-300 dark:placeholder:text-gray-600"
      />
      <p className="text-[10px] text-gray-400 dark:text-gray-500">
        Use <strong>Build Conditions</strong> for visual builder, or type SQL directly. Auto-suggest fills preset examples.
      </p>

      {showBuilder && (
        <ConditionBuilderDialog
          onClose={() => setShowBuilder(false)}
          onApply={sql => { dispatch(setWhereClause(sql)); setShowBuilder(false) }}
        />
      )}
    </div>
  )
}
