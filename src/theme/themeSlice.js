// src/theme/themeSlice.js
// Stores theme preference and syncs the 'dark' class on <html>
import { createSlice } from '@reduxjs/toolkit'

// Read saved preference from localStorage, default to 'light'
const saved = localStorage.getItem('theme') || 'light'

const themeSlice = createSlice({
  name: 'theme',
  initialState: { mode: saved },
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === 'light' ? 'dark' : 'light'
      // Persist preference
      localStorage.setItem('theme', state.mode)
      // Apply/remove 'dark' class on <html> element
      // This is what activates Tailwind's dark: variants
      document.documentElement.classList.toggle('dark', state.mode === 'dark')
    },
    initTheme(state) {
      // Called on app load to restore saved preference
      document.documentElement.classList.toggle('dark', state.mode === 'dark')
    },
  },
})

export const { toggleTheme, initTheme } = themeSlice.actions
export default themeSlice.reducer
export const selectThemeMode = s => s.theme.mode
