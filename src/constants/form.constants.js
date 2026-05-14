// src/constants/form.constants.js
export const FILE_FORMATS      = ['CSV', 'TXT', 'PARQUET']
export const DELIMITERS        = ['Comma', 'Pipe', 'Tab']
export const DELIVERY_METHODS  = ['MFT', 'SFTP', 'S3', 'Email']
export const FREQUENCIES       = ['Daily', 'Weekly', 'Monthly', 'Yearly']
export const MONTHS            = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]
export const TIMEZONES         = ['UTC', 'EST', 'CST', 'MST', 'PST']

export const NUM_RECORDS_DEFAULT = 10
export const NUM_RECORDS_MIN     = 10
export const NUM_RECORDS_MAX     = 100
