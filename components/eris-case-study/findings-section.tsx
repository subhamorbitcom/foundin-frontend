'use client'

import { motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, CircleDashed } from 'lucide-react'
import type { AuditSummary, AuditProduct } from './types'

export function FindingsSection({ summary, products }: { summary: AuditSummary, products: AuditProduct[] }) {
  const violations = products.filter(p => p.Status.includes('Violation'))
  
  return (
    <section className="py-16 bg-[#F8FAFC]">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[#64748B] mb-3 block">
            Step 3 — The Results
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1E3A8A]">
            The Audit Results
          </h2>
          <p className="text-[#64748B] mt-2 text-base">
            A comprehensive compliance snapshot, generated automatically.
          </p>
        </motion.div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {[
            { label: 'Total Products', value: summary.total_products, color: 'text-[#1E3A8A]' },
            { label: 'Violations', value: summary.violations, color: 'text-red-600', icon: AlertCircle },
            { label: 'Compliant', value: summary.compliant, color: 'text-[#22C55E]', icon: CheckCircle2 },
            { label: 'Not Scheduled', value: summary.not_scheduled, color: 'text-slate-400', icon: CircleDashed },
            { label: 'Total Penalty Exposure', value: summary.total_exposure, color: 'text-amber-600', isLarge: true },
          ].map((kpi, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={`bg-white border border-slate-200 rounded-xl p-5 shadow-sm ${kpi.isLarge ? 'col-span-2 md:col-span-1 border-amber-200 bg-amber-50/50' : ''}`}
            >
              <div className="flex items-center gap-2 mb-2">
                {kpi.icon && <kpi.icon size={16} className={kpi.color} />}
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{kpi.label}</p>
              </div>
              <p className={`text-2xl font-extrabold ${kpi.color}`}>{kpi.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Violations Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
            <h3 className="font-bold text-[#1E3A8A]">Detailed Violations ({violations.length})</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-100 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-bold">Brand</th>
                  <th className="px-6 py-4 font-bold">Generic</th>
                  <th className="px-6 py-4 font-bold text-right">Overcharge / Pack</th>
                  <th className="px-6 py-4 font-bold">Priority</th>
                  <th className="px-6 py-4 font-bold">Recommended Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {violations.map((v, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-[#1E3A8A] whitespace-nowrap">{v.Brand_Name}</td>
                    <td className="px-6 py-4 text-slate-600">{v.Generic_Name}</td>
                    <td className="px-6 py-4 font-bold text-red-600 text-right whitespace-nowrap">₹{v.Variance?.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full ${
                        v.Priority === 'Critical' ? 'bg-red-100 text-red-700 border border-red-200' :
                        v.Priority === 'High' ? 'bg-amber-100 text-amber-700 border border-amber-200' :
                        'bg-blue-100 text-[#1E3A8A] border border-blue-200'
                      }`}>
                        {v.Priority}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600 text-xs leading-relaxed max-w-xs">{v.Recommended_Action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
