'use client'

import { motion } from 'framer-motion'
import { FileSpreadsheet, Database, BarChart2 } from 'lucide-react'

const files = [
  {
    icon: FileSpreadsheet,
    filename: 'Eris_Client.xlsx',
    header: 'Client Product Portfolio',
    description:
      'The 40 products sold by Eris Healthcare, including brand names, generic compositions, strengths, dosage forms, pack sizes, and current MRPs. This was exported directly from their ERP and uploaded to Foundin\'s secure portal.',
    columns: ['Brand_Name', 'Generic_Name', 'Strength', 'Dosage_Form', 'Pack_Size', 'Current_MRP'],
    badge: '40 Products',
    badgeColor: 'text-[#1E3A8A] bg-blue-50',
  },
  {
    icon: Database,
    filename: 'NLEM_Ceiling.xlsx',
    header: 'NPPA Ceiling Price Master',
    description:
      'The latest government-notified ceiling prices (PTR per unit) for scheduled drugs, extracted from the April 1, 2026 WPI revision and the April 30, 2026 retail price fixation. Maintained by Foundin\'s live NPPA Watchover.',
    columns: ['Generic_Name', 'Strength', 'Dosage_Form', 'Ceiling_Price_PTR', 'GST_Rate', 'Notification_Date'],
    badge: 'Live Data',
    badgeColor: 'text-[#22C55E] bg-green-50',
  },
  {
    icon: BarChart2,
    filename: 'NPPA_Retail_Fix.xlsx',
    header: 'Manufacturer Retail Price Fixation',
    description:
      'The 42 new drug formulations with fixed retail prices from the April 30 Gazette notification (S.O. 2167(E)). While not directly applicable to Eris, it provided market benchmarks for strategic pricing.',
    columns: ['Formulation_Name', 'Strength', 'Unit', 'Manufacturer', 'Retail_Price_Excl_GST'],
    badge: '42 Formulations',
    badgeColor: 'text-amber-600 bg-amber-50',
  },
]

export function RawDataCards() {
  return (
    <section className="py-16 bg-[#F8FAFC]">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[#64748B] mb-3 block">
            Step 1 — Input Files
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1E3A8A]">
            The Starting Point: Three Data Files
          </h2>
          <p className="text-[#64748B] mt-2 text-base">
            Every audit begins with clean, structured data.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {files.map(({ icon: Icon, filename, header, description, columns, badge, badgeColor }, i) => (
            <motion.div
              key={filename}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 hover:scale-[1.02] hover:shadow-md transition-all duration-300 flex flex-col"
            >
              {/* Icon + badge */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#1E3A8A]/10 flex items-center justify-center">
                  <Icon size={22} className="text-[#1E3A8A]" />
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-lg ${badgeColor}`}>
                  {badge}
                </span>
              </div>

              {/* File name */}
              <code className="text-xs text-slate-400 font-mono mb-1">{filename}</code>

              {/* Header */}
              <h3 className="text-base font-bold text-[#1E3A8A] mb-3">{header}</h3>

              {/* Description */}
              <p className="text-sm text-[#64748B] leading-relaxed flex-1">{description}</p>

              {/* Sample columns */}
              <div className="mt-5 pt-4 border-t border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                  Sample Columns
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {columns.map((col) => (
                    <span
                      key={col}
                      className="text-[10px] font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded"
                    >
                      {col}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-amber-50 border-l-4 border-amber-500 p-5 rounded-r-xl"
        >
          <p className="text-sm text-[#333333] leading-relaxed">
            <span className="font-bold text-amber-700">💡 This is all Foundin needs.</span>{' '}
            The client simply exports their product list from any ERP system. The NPPA ceiling
            price data is continuously updated by our live Watchover engine. The entire audit
            comparison runs in <strong>under 5 minutes</strong>.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
