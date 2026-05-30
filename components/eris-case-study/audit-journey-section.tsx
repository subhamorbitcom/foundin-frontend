'use client'

import { motion } from 'framer-motion'
import type { AuditProduct } from './types'

const steps = [
  {
    num: 1,
    title: 'Normalize Drug Names',
    desc: 'Synonyms like "Metformin HCl" are mapped to "Metformin Hydrochloride" using a curated dictionary of 2,000+ pharmaceutical name variants.',
  },
  {
    num: 2,
    title: 'Exact Match on Generic + Strength + Form',
    desc: 'Products are matched against the NLEM ceiling price master and retail fixation lists simultaneously using a three-key join.',
  },
  {
    num: 3,
    title: 'Calculate Permissible MRP',
    desc: 'Permissible Pack MRP = (PTR per unit × (1 + GST%)) × Pack Size. GST rates (5% or 12%) are applied per drug category.',
  },
  {
    num: 4,
    title: "Compare with Client's MRP",
    desc: "If the client's declared MRP exceeds the permissible MRP, the product is immediately flagged as a violation.",
  },
  {
    num: 5,
    title: 'Compute Cumulative Liability',
    desc: 'Overcharge × estimated units sold × (1 + 15% p.a. interest) × (1 + 100% penalty) per DPCO 2013.',
  },
]

interface AuditJourneySectionProps {
  products: AuditProduct[]
}

export function AuditJourneySection({ products }: AuditJourneySectionProps) {
  // Pick the first violation product
  const example = products.find((p) => p.Status.includes('Violation')) ?? products[0]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[#64748B] mb-3 block">
            Step 2 — The Engine
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1E3A8A]">
            How the Comparison Engine Works
          </h2>
          <p className="text-[#64748B] mt-2">
            A deterministic 5-step algorithm — no guessing, no approximations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Timeline */}
          <div className="space-y-0">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-5"
              >
                {/* Circle + line */}
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-[#1E3A8A] text-white flex items-center justify-center text-sm font-bold flex-shrink-0 shadow-md">
                    {step.num}
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-0.5 h-full bg-gradient-to-b from-[#1E3A8A]/30 to-slate-100 flex-1 my-1" />
                  )}
                </div>

                {/* Text */}
                <div className="pb-8">
                  <h3 className="text-sm font-bold text-[#1E3A8A] mb-1">{step.title}</h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Concrete example */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
              {/* Card header */}
              <div className="bg-red-50 border-b border-red-100 px-6 py-4 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-red-700">
                    🔍 Live Example: {example.Brand_Name}
                  </h3>
                  <p className="text-xs text-red-500 mt-0.5">
                    {example.Generic_Name} {example.Strength} · {example.Dosage_Form}
                  </p>
                </div>
                <span className="text-xs font-bold bg-red-600 text-white px-3 py-1 rounded-full">
                  🔴 VIOLATION
                </span>
              </div>

              {/* Mini table */}
              <div className="divide-y divide-slate-100">
                {[
                  { label: 'Brand Name', value: example.Brand_Name },
                  { label: 'Generic Composition', value: `${example.Generic_Name} ${example.Strength}` },
                  { label: 'Pack Size', value: `${example.Pack_Size} ${example.Dosage_Form}s` },
                  {
                    label: 'NPPA Ceiling PTR (per unit)',
                    value: example.Ceiling_PTR_Per_Unit != null
                      ? `₹${example.Ceiling_PTR_Per_Unit.toFixed(2)}`
                      : '—',
                  },
                  {
                    label: 'Permissible Unit MRP (incl. GST)',
                    value: example.Permissible_Unit_MRP != null
                      ? `₹${example.Permissible_Unit_MRP.toFixed(2)}`
                      : '—',
                  },
                  {
                    label: 'Permissible Pack MRP',
                    value: example.Permissible_Pack_MRP != null
                      ? `₹${example.Permissible_Pack_MRP.toFixed(2)}`
                      : '—',
                    highlight: 'green',
                  },
                  {
                    label: "Client's Current MRP",
                    value: `₹${example.Current_MRP.toFixed(2)}`,
                    highlight: 'red',
                  },
                  {
                    label: 'Overcharge per Pack',
                    value: example.Variance != null ? `₹${example.Variance.toFixed(2)}` : '—',
                    highlight: 'red',
                  },
                  { label: 'Compliance Status', value: '🔴 Violation', highlight: 'red' },
                  {
                    label: 'Estimated Liability',
                    value: example.Potential_Liability,
                    highlight: 'amber',
                  },
                ].map(({ label, value, highlight }, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start justify-between px-5 py-3 text-xs ${
                      idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'
                    }`}
                  >
                    <span className="text-[#64748B] font-medium w-2/5 flex-shrink-0">{label}</span>
                    <span
                      className={`font-bold text-right ${
                        highlight === 'red'
                          ? 'text-red-600'
                          : highlight === 'green'
                          ? 'text-[#22C55E]'
                          : highlight === 'amber'
                          ? 'text-amber-600'
                          : 'text-[#333333]'
                      }`}
                    >
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Recommended action */}
              <div className="bg-[#1E3A8A] px-5 py-4">
                <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest mb-1">
                  Recommended Action
                </p>
                <p className="text-sm font-semibold text-white">{example.Recommended_Action}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
