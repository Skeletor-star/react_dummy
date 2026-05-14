// src/app/App.jsx
import ErrorBoundary from './ErrorBoundary'
import AppLayout     from './AppLayout'

export default function App() {
  return (
    <ErrorBoundary>
      <AppLayout />
    </ErrorBoundary>
  )
}
