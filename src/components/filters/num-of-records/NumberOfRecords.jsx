import { useDispatch, useSelector }       from 'react-redux'
import { ChevronUp, ChevronDown }         from 'lucide-react'
import { setNumberOfRecords, selectFilterOptions } from '../redux/filterOptionsSlice'
import { NUM_RECORDS_MIN, NUM_RECORDS_MAX }        from '../../../constants'

export default function NumberOfRecords() {
  const dispatch = useDispatch()
  const value    = useSelector(selectFilterOptions).numberOfRecords
  const step     = delta => dispatch(setNumberOfRecords(Math.min(NUM_RECORDS_MAX, Math.max(NUM_RECORDS_MIN, value + delta))))
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-gray-600 dark:text-gray-300">Number of Records</label>
      <div className="flex items-stretch border border-gray-300 dark:border-gray-600 rounded overflow-hidden w-28 bg-white dark:bg-gray-800">
        <input
          type="number" value={value} min={NUM_RECORDS_MIN} max={NUM_RECORDS_MAX}
          onChange={e => dispatch(setNumberOfRecords(Number(e.target.value)))}
          className="flex-1 px-2 py-[7px] text-sm text-center focus:outline-none bg-transparent text-gray-700 dark:text-gray-200"
        />
        <div className="flex flex-col border-l border-gray-300 dark:border-gray-600">
          <button onClick={() => step(10)} className="px-1.5 py-[3px] hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 transition-colors"><ChevronUp size={11} /></button>
          <button onClick={() => step(-10)} className="px-1.5 py-[3px] hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 border-t border-gray-300 dark:border-gray-600 transition-colors"><ChevronDown size={11} /></button>
        </div>
      </div>
      <p className="text-[10px] text-gray-400 dark:text-gray-500">Enter value between {NUM_RECORDS_MIN} and {NUM_RECORDS_MAX}</p>
    </div>
  )
}
