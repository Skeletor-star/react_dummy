// src/main.jsx
// ── Entry point ──────────────────────────────────────────
// React needs a <Provider> wrapping the whole app so every
// component can access the Redux store. This is the top-level
// setup — you only write this once.
import React    from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { store }    from './redux/store'
import { initTheme } from './theme/themeSlice'
import App          from './app/App'
import './index.css'

// Restore saved dark/light preference before first render
store.dispatch(initTheme())

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
)
