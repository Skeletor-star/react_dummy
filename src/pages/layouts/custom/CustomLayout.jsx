// src/pages/layouts/custom/CustomLayout.jsx
// ─────────────────────────────────────────────────────────────
// Custom Layout has a DIFFERENT form from the other 3 layouts:
//   • No Vendor dropdown
//   • Has Query Name field
//   • Has Output File Name field
//   • Has JOIN CONDITIONS section (when 2+ tables selected)
//   • WHERE clause still present
//   • All action buttons + schedule same as others
// ─────────────────────────────────────────────────────────────
import QueryName       from '../../../components/filters/query-name/QueryName'
import OutputFileName  from '../../../components/filters/output-file-name/OutputFileName'
import NumberOfRecords from '../../../components/filters/num-of-records/NumberOfRecords'
import SelectedColumns from '../../../components/filters/selected-columns/SelectedColumns'
import JoinConditions  from '../../../components/filters/join-conditions/JoinConditions'
import Where           from '../../../components/filters/where/Where'
import ActionBar       from '../../../components/actionButtons/ActionBar'
import GenerateSqlPanel  from '../../../components/preview/GenerateSqlPanel'
import PreviewDataPanel  from '../../../components/preview/PreviewDataPanel'
import FileOptions       from '../../../components/filters/file-format/FileOptions'
import ExtractSchedule   from '../../../components/filters/extract-schedule/ExtractSchedule'

export default function CustomLayout() {
  return (
    <div className="space-y-5">

      {/* ── Row 1: Query Name + Output File Name + Number of Records ── */}
      <div className="grid grid-cols-3 gap-4">
        <QueryName />
        <OutputFileName />
        <NumberOfRecords />
      </div>

      {/* ── Row 2: Selected Columns drop zone ── */}
      <SelectedColumns />

      {/* ── Row 3: JOIN CONDITIONS ── */}
      <JoinConditions />

      {/* ── Row 4: WHERE clause ── */}
      <Where />

      {/* ── Row 5: Action buttons ── */}
      <ActionBar isCustom={true} />

      {/* ── Row 6: SQL output ── */}
      <GenerateSqlPanel />

      {/* ── Row 7: Preview data grid ── */}
      <PreviewDataPanel />

      {/* ── Row 8: Output Options — always visible ── */}
      {/* File Format · Delimiter · Delivery Method   */}
      <FileOptions />

      {/* ── Row 9: Extract Schedule ── */}
      <ExtractSchedule />

    </div>
  )
}
