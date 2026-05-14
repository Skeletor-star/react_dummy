import { useDispatch, useSelector } from 'react-redux'
import { ChevronDown }              from 'lucide-react'
import { setVendor, selectVendor }  from './redux/vendorSlice'
import { VENDORS }                  from '../../../payload/tableData'

export default function Vendor() {
  const dispatch = useDispatch()
  const selected = useSelector(selectVendor)
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
        Vendor Name <span className="text-red-500">*</span>
      </label>
      <div className="relative">
        <select
          value={selected}
          onChange={e => dispatch(setVendor(e.target.value))}
          className="w-full appearance-none bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600
                     rounded px-3 py-[7px] text-sm text-gray-700 dark:text-gray-200 pr-8
                     focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand/20 transition-colors"
        >
          <option value="">Select vendor...</option>
          {VENDORS.map(v => <option key={v} value={v}>{v}</option>)}
        </select>
        <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      </div>
      <p className="text-[10px] text-gray-400 dark:text-gray-500">e.g., Optum, PSI, PRIME</p>
    </div>
  )
}
