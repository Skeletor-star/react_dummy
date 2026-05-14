import LayoutNavTree from './LayoutNavTree'
import QuickLinksNav from './QuickLinksNav'

export default function Sidebar() {
  return (
    <aside className="w-64 shrink-0 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 flex flex-col h-full overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        <LayoutNavTree />
        <QuickLinksNav />
      </div>
      <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-brand rounded flex items-center justify-center shrink-0">
            <div className="grid grid-cols-2 gap-[2px] w-3 h-3">
              {[...Array(4)].map((_, i) => <div key={i} className="bg-white rounded-[1px]" />)}
            </div>
          </div>
          <span className="text-[10px] text-gray-400 dark:text-gray-500">EmblemHealth · Data Analytics</span>
        </div>
      </div>
    </aside>
  )
}
