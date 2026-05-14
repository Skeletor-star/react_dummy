import Header      from '../components/header/Header'
import Sidebar     from '../components/sidebar/Sidebar'
import MainContent from '../components/mainContent/MainContent'

export default function AppLayout() {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-surface dark:bg-gray-950">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <MainContent />
      </div>
    </div>
  )
}
