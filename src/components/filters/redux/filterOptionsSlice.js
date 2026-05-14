// src/components/filters/redux/filterOptionsSlice.js
// Manages every form field in the main panel:
// vendor, records, where, schedule settings, SQL output, preview data
import { createSlice } from '@reduxjs/toolkit'
import { NUM_RECORDS_DEFAULT } from '../../../constants'

const initialState = {
  // ── Custom Layout fields ──────────────────────────
  queryName:      '',
  outputFileName: '',

  // ── Shared fields (all layouts) ───────────────────
  numberOfRecords: NUM_RECORDS_DEFAULT,
  whereClause:     '',

  // ── Extract Schedule ──────────────────────────────
  scheduleEnabled: false,
  fileFormat:      'CSV',
  delimiter:       'Comma',
  deliveryMethod:  'MFT',
  frequency:       'Monthly',
  startingMonth:   'January',
  dayOfMonth:      1,
  time:            '09:00',
  timezone:        'UTC',

  // ── Output state ─────────────────────────────────
  generatedSql:  '',
  previewData:   [],
  isGenerating:  false,
  isPreviewing:  false,
}

const filterOptionsSlice = createSlice({
  name: 'filterOptions',
  initialState,
  reducers: {
    setQueryName:       (s, { payload }) => { s.queryName       = payload },
    setOutputFileName:  (s, { payload }) => { s.outputFileName  = payload },
    setNumberOfRecords: (s, { payload }) => { s.numberOfRecords = payload },
    setWhereClause:     (s, { payload }) => { s.whereClause     = payload },
    setFileFormat:      (s, { payload }) => { s.fileFormat      = payload },
    setDelimiter:       (s, { payload }) => { s.delimiter       = payload },
    setDeliveryMethod:  (s, { payload }) => { s.deliveryMethod  = payload },
    setFrequency:       (s, { payload }) => { s.frequency       = payload },
    setStartingMonth:   (s, { payload }) => { s.startingMonth   = payload },
    setDayOfMonth:      (s, { payload }) => { s.dayOfMonth      = payload },
    setTime:            (s, { payload }) => { s.time            = payload },
    setTimezone:        (s, { payload }) => { s.timezone        = payload },
    toggleSchedule:     s               => { s.scheduleEnabled  = !s.scheduleEnabled },
    setGeneratedSql:    (s, { payload }) => { s.generatedSql    = payload },
    setPreviewData:     (s, { payload }) => { s.previewData     = payload },
    setIsGenerating:    (s, { payload }) => { s.isGenerating    = payload },
    setIsPreviewing:    (s, { payload }) => { s.isPreviewing    = payload },
    resetFilterOptions: ()               => initialState,
  },
})

export const {
  setQueryName, setOutputFileName, setNumberOfRecords, setWhereClause,
  setFileFormat, setDelimiter, setDeliveryMethod, setFrequency,
  setStartingMonth, setDayOfMonth, setTime, setTimezone, toggleSchedule,
  setGeneratedSql, setPreviewData, setIsGenerating, setIsPreviewing,
  resetFilterOptions,
} = filterOptionsSlice.actions

export default filterOptionsSlice.reducer

// ── Selectors ─────────────────────────────────────
export const selectFilterOptions   = s => s.filterOptions
export const selectGeneratedSql    = s => s.filterOptions.generatedSql
export const selectPreviewData     = s => s.filterOptions.previewData
export const selectIsGenerating    = s => s.filterOptions.isGenerating
export const selectIsPreviewing    = s => s.filterOptions.isPreviewing
export const selectScheduleEnabled = s => s.filterOptions.scheduleEnabled
