import { useSelector }             from 'react-redux'
import { selectPreviewData, selectIsPreviewing } from '../filters/redux/filterOptionsSlice'
import { selectSelectedColumns }   from '../sidebar/redux/sidebarSlice'

export default function PreviewDataPanel() {
  const data    = useSelector(selectPreviewData)
  const loading = useSelector(selectIsPreviewing)
  const columns = useSelector(selectSelectedColumns)

  if (loading) return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-8 flex flex-col items-center gap-3 bg-white dark:bg-gray-900 animate-fade-in">
      <div className="w-6 h-6 border-2 border-brand border-t-transparent rounded-full animate-spin" />
      <p className="text-xs text-gray-400 dark:text-gray-500">Fetching preview data...</p>
    </div>
  )

  if (!data || data.length === 0) return null

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden animate-fade-in">
      <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <span className="text-xs font-semibold text-gray-700 dark:text-gray-200">Preview Data</span>
        <span className="bg-brand text-white text-[10px] rounded-full px-1.5 py-0.5 font-bold">{data.length} rows</span>
      </div>
      <div className="overflow-x-auto max-h-64">
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800 sticky top-0 z-10">
              {columns.map(col => (
                <th key={`${col.tableId}-${col.columnId}`}
                  className="px-3 py-2 text-left font-mono text-[10px] text-gray-500 dark:text-gray-400
                             border-b border-gray-200 dark:border-gray-700 whitespace-nowrap font-semibold">
                  {col.columnLabel}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIdx) => (
              <tr key={rowIdx}
                className={rowIdx % 2 === 0
                  ? 'bg-white dark:bg-gray-900 hover:bg-brand-50/30 dark:hover:bg-brand/5'
                  : 'bg-gray-50/40 dark:bg-gray-800/40 hover:bg-brand-50/30 dark:hover:bg-brand/5'}>
                {columns.map(col => (
                  <td key={`${col.tableId}-${col.columnId}`}
                    className="px-3 py-1.5 font-mono text-gray-600 dark:text-gray-400 whitespace-nowrap border-b border-gray-100 dark:border-gray-800">
                    {row[col.columnId] ?? <span className="text-gray-300 dark:text-gray-700">—</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
