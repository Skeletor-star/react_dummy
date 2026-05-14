// src/redux/store.js
// ──────────────────────────────────────────────────────────
// The Redux store is the SINGLE source of truth for the app.
// Think of it as a database in memory that every component
// can read from and write to.
//
// We have 3 slices:
//   sidebar       → layout selected, tables expanded, columns selected
//   filterOptions → all form fields (vendor, records, where, schedule)
//   vendor        → which vendor is selected
// ──────────────────────────────────────────────────────────
import { configureStore } from '@reduxjs/toolkit'
import sidebarReducer       from '../components/sidebar/redux/sidebarSlice'
import filterOptionsReducer from '../components/filters/redux/filterOptionsSlice'
import vendorReducer        from '../components/filters/vendor/redux/vendorSlice'
import themeReducer         from '../theme/themeSlice'

export const store = configureStore({
  reducer: {
    sidebar:       sidebarReducer,
    filterOptions: filterOptionsReducer,
    vendor:        vendorReducer,
    theme:         themeReducer,
  },
})
