import { useSelector }    from 'react-redux'
import { selectActiveLayout, selectActiveQuickLink } from '../sidebar/redux/sidebarSlice'
import CustomLayout       from '../../pages/layouts/custom/CustomLayout'
import StandardLayout     from '../../pages/layouts/standard/StandardLayout'
import SharedRiskLayout   from '../../pages/layouts/shared-risk/SharedRiskLayout'
import SharedSavingLayout from '../../pages/layouts/shared-saving/SharedSavingLayout'
import WelcomeCard        from '../welcome/WelcomeCard'

const LAYOUT_MAP = { custom: CustomLayout, standard: StandardLayout, shared_risk: SharedRiskLayout, shared_saving: SharedSavingLayout }
const LAYOUT_LABELS = { custom: 'Custom Layout', standard: 'Standard Layout', shared_risk: 'Shared Risk Layout', shared_saving: 'Shared Saving Layout' }
const LAYOUT_SUBTITLES = {
  custom:        'Write a custom multi-dataset query with column-level control.',
  standard:      'Build vendor-specific extracts from a single dataset.',
  shared_risk:   'Configure shared risk extract with vendor-specific filters.',
  shared_saving: 'Configure shared savings extract with vendor-specific filters.',
}

function PageHeading({ title, subtitle }) {
  return (
    <div className="mb-5 pb-4 border-b border-gray-200 dark:border-gray-700">
      <h2 className="text-base font-semibold text-gray-800 dark:text-gray-100">{title}</h2>
      {subtitle && <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{subtitle}</p>}
    </div>
  )
}

export default function MainContent() {
  const activeLayout    = useSelector(selectActiveLayout)
  const activeQuickLink = useSelector(selectActiveQuickLink)
  const LayoutComponent = activeLayout ? LAYOUT_MAP[activeLayout] : null

  return (
    <main className="flex-1 overflow-y-auto bg-white dark:bg-gray-900">
      <div className="p-6 max-w-5xl mx-auto">
        {(activeLayout || activeQuickLink) && (
          <div className="flex items-center gap-1.5 text-[11px] text-gray-400 dark:text-gray-500 mb-4">
            <span>Portal</span><span>/</span>
            <span className="text-brand font-medium">
              {activeLayout ? LAYOUT_LABELS[activeLayout] : activeQuickLink === 'help' ? 'Help' : 'History'}
            </span>
          </div>
        )}
        {activeQuickLink === 'help' && <WelcomeCard />}
        {activeQuickLink === 'history' && (
          <div className="flex flex-col items-center justify-center py-20 text-center gap-3">
            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center"><span className="text-xl">🕒</span></div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-300">No extract history yet</p>
            <p className="text-xs text-gray-400 dark:text-gray-500">Saved extracts will appear here after you run your first job.</p>
          </div>
        )}
        {activeLayout && LayoutComponent && !activeQuickLink && (
          <><PageHeading title={LAYOUT_LABELS[activeLayout]} subtitle={LAYOUT_SUBTITLES[activeLayout]} /><LayoutComponent /></>
        )}
        {!activeLayout && !activeQuickLink && <WelcomeCard />}
      </div>
    </main>
  )
}
