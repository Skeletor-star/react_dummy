import { useState } from 'react'
import { HelpCircle, ChevronUp, ChevronDown, LayoutGrid, MousePointerClick, Columns, Filter, Code2, Save, GripVertical } from 'lucide-react'

const STEPS = [
  { n:1, Icon: LayoutGrid,        title: 'Choose a Layout',       desc: 'Select Standard for vendor-specific extracts, or Custom for multi-dataset queries with column-level control.' },
  { n:2, Icon: Columns,           title: 'Select Your Columns',   desc: 'Expand a dataset table, click columns to add them, or drag into the Selected Columns area. Use "Select All" to grab every column.' },
  { n:3, Icon: MousePointerClick, title: 'Pick a Vendor',         desc: 'Standard layouts: select a vendor (EXL, Optum, etc.) to auto-fill WHERE conditions. Custom: enter a Query Name and Output File Name.' },
  { n:4, Icon: Filter,            title: 'Add Filter Conditions', desc: 'Click "Build Conditions" for a visual WHERE builder with AND/OR/IN/LIKE/BETWEEN operators, GROUP BY and ORDER BY. Or type SQL directly.' },
  { n:5, Icon: Code2,             title: 'Generate SQL & Preview', desc: 'Click Generate SQL to see the full query. Click Preview Data to load sample rows from the dataset.' },
  { n:6, Icon: Save,              title: 'Save & Schedule',       desc: 'Configure Output Options (format, delimiter, delivery). Enable Extract Schedule for recurring jobs. Click Save Extract or Run Job.' },
]

function Accordion({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
      <button onClick={() => setOpen(o => !o)}
        className="flex items-center justify-between w-full px-5 py-3 bg-gray-50 dark:bg-gray-800/60 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-left">
        <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">{title}</span>
        {open ? <ChevronUp size={15} className="text-gray-400" /> : <ChevronDown size={15} className="text-gray-400" />}
      </button>
      {open && <div className="p-5 bg-white dark:bg-gray-900 animate-slide-down">{children}</div>}
    </div>
  )
}

export default function WelcomeCard() {
  return (
    <div className="max-w-3xl space-y-4">
      <div className="flex items-start gap-3 mb-6">
        <div className="w-9 h-9 bg-brand-100 dark:bg-brand/20 rounded-lg flex items-center justify-center shrink-0">
          <HelpCircle size={18} className="text-brand" />
        </div>
        <div>
          <h1 className="text-base font-semibold text-gray-800 dark:text-gray-100">Help &amp; User Guide</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Learn how to build, preview, and schedule data extracts.</p>
        </div>
      </div>

      <Accordion title="❶  Getting Started">
        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
          The Vendor Extract Generation Portal helps you build, preview, and schedule data extracts from EmblemHealth datasets.
        </p>
        <div className="space-y-4">
          {STEPS.map(({ n, Icon, title, desc }) => (
            <div key={n} className="flex items-start gap-4">
              <div className="flex items-center justify-center w-7 h-7 rounded-full bg-brand text-white text-xs font-bold shrink-0 mt-0.5">{n}</div>
              <div>
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 flex items-center gap-1.5 mb-0.5">
                  <Icon size={13} className="text-brand shrink-0" />{title}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Accordion>

      <Accordion title="❷  Sidebar — Layouts, Datasets & Quick Links" defaultOpen={false}>
        <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
          <p><strong className="text-gray-800 dark:text-gray-100">Layouts</strong> — 4 layouts available. Click to expand and reveal 11 extract tables.</p>
          <p><strong className="text-gray-800 dark:text-gray-100">Dataset tables</strong> — Click to expand column list. Each shows a column count badge.</p>
          <p><strong className="text-gray-800 dark:text-gray-100">Quick Links</strong> — Jump to Help or view extract History.</p>
        </div>
      </Accordion>

      <Accordion title="❸  Condition Builder (WHERE / GROUP BY / ORDER BY)" defaultOpen={false}>
        <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
          <p>Click <strong className="text-brand">Build Conditions</strong> in the WHERE section to open the visual builder:</p>
          <div className="space-y-2 ml-1">
            {[
              ['WHERE tab', 'Add conditions with =, !=, >, <, LIKE, IN, BETWEEN, IS NULL etc. Chain them with AND / OR.'],
              ['GROUP BY tab', 'Pick columns to group your results. Use with aggregate functions.'],
              ['ORDER BY tab', 'Choose sort columns and direction (ASC or DESC).'],
            ].map(([label, desc]) => (
              <div key={label} className="flex items-start gap-2">
                <span className="bg-brand-100 dark:bg-brand/20 text-brand text-[10px] font-bold rounded px-1.5 py-0.5 shrink-0 mt-0.5">{label}</span>
                <p className="text-xs text-gray-500 dark:text-gray-400">{desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500">Click <strong>Apply Conditions</strong> to write the generated SQL to the WHERE field. You can still edit it manually after.</p>
        </div>
      </Accordion>

      <Accordion title="❹  Drag & Drop Columns" defaultOpen={false}>
        <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
          <p><strong className="text-gray-800 dark:text-gray-100">3 ways</strong> to add columns:</p>
          <div className="space-y-2 ml-1">
            {['Click a column checkbox → instantly appears as a chip.', 'Click Select All (N) → adds every column from that table.', 'Drag a column (grab the grip icon) → drop onto Selected Columns area.'].map((t, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="bg-brand-100 dark:bg-brand/20 text-brand text-xs font-bold rounded px-1.5 py-0.5 shrink-0">{i + 1}</span>
                <p className="text-xs">{t}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500">Remove a column: click ✕ on its chip in the drop zone.</p>
        </div>
      </Accordion>
    </div>
  )
}
