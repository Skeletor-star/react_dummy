// src/components/filters/vendor/redux/vendorSlice.js
// Vendor gets its own slice because in production it would
// also store vendor-specific WHERE clause presets loaded from API
import { createSlice } from '@reduxjs/toolkit'

const vendorSlice = createSlice({
  name: 'vendor',
  initialState: { selectedVendor: '' },
  reducers: {
    setVendor:   (s, { payload }) => { s.selectedVendor = payload },
    clearVendor: s                => { s.selectedVendor = '' },
  },
})

export const { setVendor, clearVendor } = vendorSlice.actions
export default vendorSlice.reducer

export const selectVendor = s => s.vendor.selectedVendor
