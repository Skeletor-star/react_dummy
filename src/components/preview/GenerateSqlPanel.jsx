import { useState }                from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Copy, Check, X }          from 'lucide-react'
import { selectGeneratedSql, setGeneratedSql } from '../filters/redux/filterOptionsSlice'

function highlightSQL(sql) {
  return sql
    .replace(/\b(SELECT|FROM|WHERE|LIMIT|AND|OR|IN|JOIN|ON|AS|DISTINCT|NOT|NULL|IS|GROUP\s+BY|ORDER\s+BY|BETWEEN)\b/g,
      '<span class="sql-keyword">$1</span>')
    .replace(/\b(LIMIT \d+)\b/g, '<span class="sql-clause">$1</span>')
    .replace(/'([^']*)'/g, "<span class=\"sql-string\">'$1'</span>")
}

export default function GenerateSqlPanel() {
  const dispatch          = useDispatch()
  const sql               = useSelector(selectGeneratedSql)
  const [copied, setCopied] = useState(false)

  if (!sql) return null

  const handleCopy = () => {
    navigator.clipboard.writeText(sql)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden animate-fade-in">
      <div className="flex items-center justify-between px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <span className="text-xs font-semibold text-gray-700 dark:text-gray-200">Generated SQL</span>
        <div className="flex items-center gap-3">
          <button onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 hover:text-brand transition-colors">
            {copied
              ? <><Check size={12} className="text-green-500" /><span className="text-green-600 dark:text-green-400">Copied!</span></>
              : <><Copy size={12} />Copy</>}
          </button>
          <button onClick={() => dispatch(setGeneratedSql(''))}
            className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500 hover:text-red-500 transition-colors">
            <X size={12} />Clear
          </button>
        </div>
      </div>
      <div className="bg-[#1e1e2e] p-4 overflow-x-auto">
        <pre className="text-[12px] font-mono text-gray-200 leading-relaxed whitespace-pre-wrap"
          dangerouslySetInnerHTML={{ __html: highlightSQL(sql) }} />
      </div>
    </div>
  )
}
