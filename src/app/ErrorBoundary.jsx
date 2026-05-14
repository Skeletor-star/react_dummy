// src/app/ErrorBoundary.jsx
// ── Why Error Boundaries? ────────────────────────────────
// In React, if one component throws a JS error, the whole app
// goes blank. ErrorBoundary catches that error and shows a
// friendly fallback UI instead. Production apps always have this.
import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { hasError: false, error: null }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <div className="flex items-center justify-center h-screen bg-red-50">
        <div className="text-center p-10 max-w-md">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">⚠️</span>
          </div>
          <h2 className="text-lg font-semibold text-red-700 mb-2">Something went wrong</h2>
          <p className="text-sm text-red-500 font-mono bg-red-50 border border-red-200 rounded p-3 mb-4 text-left">
            {this.state.error?.message}
          </p>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="px-4 py-2 bg-red-600 text-white rounded text-sm hover:bg-red-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }
}
