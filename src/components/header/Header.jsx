import { useDispatch, useSelector } from 'react-redux'
import { Sun, Moon }               from 'lucide-react'
import { toggleTheme, selectThemeMode } from '../../theme/themeSlice'
import { PORTAL_TITLE }            from '../../constants'

export default function Header() {
  const dispatch = useDispatch()
  const mode     = useSelector(selectThemeMode)
  const isDark   = mode === 'dark'

  return (
    <header className="h-11 bg-brand flex items-center justify-between px-5 shadow-md shrink-0 z-30">
      <div className="flex items-center gap-3">
        <div className="grid grid-cols-2 gap-[3px] w-[14px] h-[14px]">
          {[...Array(4)].map((_, i) => <div key={i} className="bg-white/80 rounded-[1px]" />)}
        </div>
        <span className="text-white font-semibold text-sm tracking-wide select-none">{PORTAL_TITLE}</span>
      </div>
      <button
        onClick={() => dispatch(toggleTheme())}
        className="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors text-[11px] px-2 py-1 rounded hover:bg-white/10"
        title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        {isDark ? <Sun size={14} /> : <Moon size={14} />}
        <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
      </button>
    </header>
  )
}
