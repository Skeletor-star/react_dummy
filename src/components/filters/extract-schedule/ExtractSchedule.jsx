import { useDispatch, useSelector }  from 'react-redux'
import { ChevronDown, Calendar }     from 'lucide-react'
import {
  setFrequency, setStartingMonth, setDayOfMonth, setTime, setTimezone,
  toggleSchedule, selectFilterOptions, selectScheduleEnabled,
} from '../redux/filterOptionsSlice'
import { FREQUENCIES, MONTHS, TIMEZONES } from '../../../constants'

function SelectField({ label, value, options, onChange }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">{label}</label>
      <div className="relative">
        <select value={value} onChange={e => onChange(e.target.value)}
          className="w-full appearance-none border border-gray-300 dark:border-gray-600 rounded px-2.5 py-[6px] text-xs
                     bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200
                     focus:outline-none focus:border-brand pr-7 transition-colors">
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
        <ChevronDown size={11} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      </div>
    </div>
  )
}

export default function ExtractSchedule() {
  const dispatch = useDispatch()
  const opts     = useSelector(selectFilterOptions)
  const enabled  = useSelector(selectScheduleEnabled)

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
      <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 dark:bg-gray-800/60 border-b border-gray-200 dark:border-gray-700">
        <button onClick={() => dispatch(toggleSchedule())}
          className={`relative w-9 h-5 rounded-full transition-colors duration-200 shrink-0 ${enabled ? 'bg-brand' : 'bg-gray-300 dark:bg-gray-600'}`}>
          <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${enabled ? 'translate-x-4' : 'translate-x-0'}`} />
        </button>
        <Calendar size={13} className="text-gray-500 dark:text-gray-400" />
        <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Extract Schedule</span>
        <span className="text-[10px] text-gray-400 dark:text-gray-500">(optional — for recurring jobs)</span>
        {enabled && <span className="text-[10px] bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800 rounded-full px-2 py-0.5 font-medium ml-auto">Active</span>}
      </div>

      {enabled && (
        <div className="p-4 bg-white dark:bg-gray-900 animate-slide-down">
          <div className="grid grid-cols-5 gap-3">
            <SelectField label="Frequency"      value={opts.frequency}     options={FREQUENCIES} onChange={v => dispatch(setFrequency(v))} />
            <SelectField label="Starting Month" value={opts.startingMonth} options={MONTHS}      onChange={v => dispatch(setStartingMonth(v))} />
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Day of Month</label>
              <input type="number" min={1} max={31} value={opts.dayOfMonth}
                onChange={e => dispatch(setDayOfMonth(Number(e.target.value)))}
                className="border border-gray-300 dark:border-gray-600 rounded px-2.5 py-[6px] text-xs
                           bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200
                           focus:outline-none focus:border-brand transition-colors" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Time</label>
              <input type="time" value={opts.time} onChange={e => dispatch(setTime(e.target.value))}
                className="border border-gray-300 dark:border-gray-600 rounded px-2.5 py-[6px] text-xs
                           bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200
                           focus:outline-none focus:border-brand transition-colors" />
            </div>
            <SelectField label="Timezone" value={opts.timezone} options={TIMEZONES} onChange={v => dispatch(setTimezone(v))} />
          </div>
        </div>
      )}
    </div>
  )
}
