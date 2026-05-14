import { useDispatch, useSelector }                   from 'react-redux'
import { ChevronDown, FileDown, Info }                from 'lucide-react'
import { setFileFormat, setDelimiter, setDeliveryMethod, selectFilterOptions } from '../redux/filterOptionsSlice'
import { FILE_FORMATS, DELIMITERS, DELIVERY_METHODS } from '../../../constants'

function SelectField({ label, value, options, onChange, note }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">{label}</label>
      <div className="relative">
        <select value={value} onChange={e => onChange(e.target.value)}
          className="w-full appearance-none bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600
                     rounded px-3 py-[7px] text-sm text-gray-700 dark:text-gray-200 pr-8
                     focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand/20 transition-colors">
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
        <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      </div>
      {note && <p className="text-[10px] text-gray-400 dark:text-gray-500 leading-tight">{note}</p>}
    </div>
  )
}

export default function FileOptions() {
  const dispatch = useDispatch()
  const opts     = useSelector(selectFilterOptions)
  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-gray-800/60 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <FileDown size={14} className="text-brand" />
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">Output Options</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-gray-400 dark:text-gray-500">
          <Info size={11} />
          <span>Applied when saving or running a job</span>
        </div>
      </div>
      <div className="p-4 bg-white dark:bg-gray-900">
        <div className="grid grid-cols-3 gap-4">
          <SelectField label="File Format"     value={opts.fileFormat}     options={FILE_FORMATS}     onChange={v => dispatch(setFileFormat(v))}     note="Choose the output file format" />
          <SelectField label="Delimiter"       value={opts.delimiter}      options={DELIMITERS}       onChange={v => dispatch(setDelimiter(v))}      note="Only Comma (,) is supported for CSV" />
          <SelectField label="Delivery Method" value={opts.deliveryMethod} options={DELIVERY_METHODS} onChange={v => dispatch(setDeliveryMethod(v))} note="How the file will be delivered" />
        </div>
      </div>
    </div>
  )
}
