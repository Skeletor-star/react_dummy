// src/pages/layouts/LayoutMainContent.jsx
// ─────────────────────────────────────────────────────────────
// WHY ONE SHARED COMPONENT FOR 3 LAYOUTS?
//   Standard, Shared Risk, and Shared Saving all have the
//   exact same form. Instead of copy-pasting the same JSX 3
//   times (which causes bugs when you update one but forget
//   the others), we write it ONCE here and all 3 import it.
//   This is the DRY principle: Don't Repeat Yourself.
// ─────────────────────────────────────────────────────────────
import Vendor          from '../../components/filters/vendor/Vendor'
import NumberOfRecords from '../../components/filters/num-of-records/NumberOfRecords'
import SelectedColumns from '../../components/filters/selected-columns/SelectedColumns'
import Where           from '../../components/filters/where/Where'
import ActionBar       from '../../components/actionButtons/ActionBar'
import GenerateSqlPanel  from '../../components/preview/GenerateSqlPanel'
import PreviewDataPanel  from '../../components/preview/PreviewDataPanel'
import FileOptions       from '../../components/filters/file-format/FileOptions'
import ExtractSchedule   from '../../components/filters/extract-schedule/ExtractSchedule'

export default function LayoutMainContent({ layoutLabel }) {
  return (
    <div className="space-y-5">

      {/* ── Row 1: Vendor dropdown + Number of Records ── */}
      <div className="flex items-start gap-4 flex-wrap">
        <div className="w-56">
          <Vendor />
        </div>
        <NumberOfRecords />
      </div>

      {/* ── Row 2: Selected Columns drop zone ── */}
      <SelectedColumns />

      {/* ── Row 3: WHERE clause ── */}
      <Where />

      {/* ── Row 4: Action buttons ── */}
      <ActionBar isCustom={false} />

      {/* ── Row 5: SQL output (only visible after Generate SQL) ── */}
      <GenerateSqlPanel />

      {/* ── Row 6: Preview data grid (only visible after Preview Data) ── */}
      <PreviewDataPanel />

      {/* ── Row 7: Output Options — always visible ── */}
      {/* File Format · Delimiter · Delivery Method                    */}
      {/* User can configure and Save Extract without scheduling        */}
      <FileOptions />

      {/* ── Row 8: Extract Schedule — optional recurring job setup ── */}
      <ExtractSchedule />

    </div>
  )
}
