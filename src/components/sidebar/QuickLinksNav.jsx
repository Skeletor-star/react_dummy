import { useDispatch, useSelector } from 'react-redux'
import { HelpCircle, History, Link2 } from 'lucide-react'
import { setActiveQuickLink, selectActiveQuickLink } from './redux/sidebarSlice'
import { QUICK_LINK_IDS } from '../../constants'

const LINKS = [
  { id: QUICK_LINK_IDS.HELP,    label: 'Help',    Icon: HelpCircle },
  { id: QUICK_LINK_IDS.HISTORY, label: 'History', Icon: History },
]

export default function QuickLinksNav() {
  const dispatch        = useDispatch()
  const activeQuickLink = useSelector(selectActiveQuickLink)
  return (
    <div className="mt-1">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-t border-gray-200 dark:border-gray-700 bg-gray-50/60 dark:bg-gray-800/40">
        <Link2 size={12} className="text-brand" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">Quick Links</span>
      </div>
      {LINKS.map(({ id, label, Icon }) => {
        const isActive = activeQuickLink === id
        return (
          <button key={id} onClick={() => dispatch(setActiveQuickLink(id))}
            className={`flex items-center gap-2 w-full px-3 py-2.5 text-left transition-colors border-r-2 group
              ${isActive ? 'bg-brand-50 dark:bg-brand/10 border-brand text-brand font-semibold' : 'border-transparent text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 font-medium'}`}>
            <Icon size={13} className={isActive ? 'text-brand' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300'} />
            <span className="text-xs">{label}</span>
          </button>
        )
      })}
    </div>
  )
}
