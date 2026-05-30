'use client'

import { motion } from 'framer-motion'
import { FileText, Download } from 'lucide-react'

const reports = [
  {
    title: 'Executive Summary Dashboard',
    desc: 'High-level compliance overview, financial exposure, and key risk indicators for C-suite.',
    endpoint: '/case-study/Foundin_Executive_Summary.pdf',
    color: 'bg-blue-50',
  },
  {
    title: 'Violation Action Plan',
    desc: 'Detailed breakdown of all 8 violations with specific MRP reduction steps and timelines.',
    endpoint: '/case-study/Foundin_Violation_Action_Plan.pdf',
    color: 'bg-red-50',
  },
  {
    title: 'Compliance Certificate',
    desc: 'Formal post-remediation certification proving alignment with NPPA regulations.',
    endpoint: '/case-study/Foundin_Compliance_Certificate.pdf',
    color: 'bg-green-50',
  },
]

export function DeliverableCards() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[#64748B] mb-3 block">
            Step 4 — The Output
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1E3A8A] mb-2">
            The Final Reports
          </h2>
          <p className="text-[#64748B] text-base max-w-2xl mx-auto">
            Three premium add-ons, board-ready and hyper-personalized.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reports.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all flex flex-col group"
            >
              {/* PDF Preview Thumbnail */}
              <div className={`w-full aspect-[3/4] ${r.color} rounded-xl border border-slate-100 flex flex-col mb-6 relative overflow-hidden`}>
                <div className="h-2 w-full bg-[#1E3A8A]" />
                <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                  <FileText size={48} className="text-[#1E3A8A] mb-4 opacity-80" />
                  <p className="text-sm font-bold text-[#1E3A8A] leading-tight px-2">{r.title}</p>
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <h3 className="text-lg font-bold text-[#1E3A8A] mb-2">{r.title}</h3>
              <p className="text-sm text-[#64748B] mb-6 flex-1">{r.desc}</p>

              <a
                href={r.endpoint}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 bg-[#1E3A8A] text-white font-medium rounded-lg hover:bg-[#1E40AF] transition"
              >
                <Download size={16} />
                Download PDF
              </a>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-sm text-[#64748B] mt-12"
        >
          These reports are generated automatically by Foundin's engine. For every client, the same level of detail and personalization is delivered within 72 hours.
        </motion.p>
      </div>
    </section>
  )
}
