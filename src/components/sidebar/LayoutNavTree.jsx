import { useDispatch, useSelector } from 'react-redux'
import { ChevronRight, ChevronDown, Wrench, List, Shield, PiggyBank, LayoutGrid } from 'lucide-react'
import { LAYOUTS } from '../../payload/tableData'
import { setActiveLayout, selectActiveLayout, selectExpandedLayouts } from './redux/sidebarSlice'
import DatasetTree from './DatasetTree'

const ICON_MAP = { custom: Wrench, standard: List, risk: Shield, saving: PiggyBank }

export default function LayoutNavTree() {
  const dispatch        = useDispatch()
  const activeLayout    = useSelector(selectActiveLayout)
  const expandedLayouts = useSelector(selectExpandedLayouts)

  return (
    <div>
      <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-200 dark:border-gray-700 bg-gray-50/60 dark:bg-gray-800/40">
        <LayoutGrid size={12} className="text-brand" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">Layouts</span>
      </div>
      {LAYOUTS.map(layout => {
        const Icon       = ICON_MAP[layout.icon] || List
        const isActive   = activeLayout === layout.id
        const isExpanded = expandedLayouts[layout.id] || false
        return (
          <div key={layout.id}>
            <div
              onClick={() => dispatch(setActiveLayout(layout.id))}
              className={`flex items-center gap-2 px-3 py-2.5 cursor-pointer transition-colors group border-r-2
                ${isActive ? 'bg-brand-50 dark:bg-brand/10 border-brand' : 'hover:bg-gray-50 dark:hover:bg-gray-800 border-transparent'}`}
            >
              <Icon size={13} className={isActive ? 'text-brand shrink-0' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300 shrink-0'} />
              <span className={`text-xs flex-1 ${isActive ? 'text-brand font-semibold' : 'text-gray-700 dark:text-gray-300 font-medium'}`}>{layout.label}</span>
              <span className={isActive ? 'text-brand' : 'text-gray-300 dark:text-gray-600'}>
                {isExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
              </span>
            </div>
            {isExpanded && (
              <div className="bg-gray-50/40 dark:bg-gray-800/20 border-y border-gray-100 dark:border-gray-700/50 animate-slide-down">
                <DatasetTree />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
