import { useDispatch, useSelector } from 'react-redux'
import { setOutputFileName, selectFilterOptions } from '../redux/filterOptionsSlice'
export default function OutputFileName() {
  const dispatch = useDispatch()
  const value    = useSelector(selectFilterOptions).outputFileName
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-gray-600 dark:text-gray-300">Output File Name</label>
      <input type="text" value={value} onChange={e => dispatch(setOutputFileName(e.target.value))}
        placeholder="output_extract"
        className="border border-gray-300 dark:border-gray-600 rounded px-3 py-[7px] text-sm
                   bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200
                   focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand/20
                   transition-colors placeholder:text-gray-300 dark:placeholder:text-gray-600" />
      <p className="text-[10px] text-gray-400 dark:text-gray-500">Name for the generated extract file</p>
    </div>
  )
}
