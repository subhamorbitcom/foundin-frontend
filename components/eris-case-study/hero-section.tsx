'use client'

import { motion } from 'framer-motion'

import type { AuditSummary } from './types'

export function HeroSection({ summary }: { summary: AuditSummary }) {
  return (
    <section className="bg-[#F8FAFC] border-l-4 border-[#1E3A8A] py-20 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1E3A8A 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl md:text-5xl font-extrabold text-[#1E3A8A] mb-4 tracking-tight">
            How Foundin Audited Eris Healthcare
          </h1>
          <p className="text-xl text-[#64748B] mb-6 max-w-3xl mx-auto font-medium">
            From raw product data to actionable compliance reports – a complete DPCO audit journey.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-2xl mx-auto mb-10"
        >
          <p className="text-[#333333] text-lg leading-relaxed">
            In May 2026, Foundin conducted a comprehensive DPCO price compliance audit for Eris Healthcare Pvt. Ltd. We analyzed <span className="font-semibold">{summary.total_products} products</span> against the latest NPPA ceiling prices, identified <span className="font-semibold text-red-600">{summary.violations} violations</span>, and uncovered a potential penalty of <span className="font-semibold text-amber-600">{summary.total_exposure}</span>. This case study walks you through every step of the process.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center gap-4 flex-wrap"
        >
          {/* Custom Badges to avoid dependency issues if shadcn isn't fully setup */}
          <div className="inline-flex items-center rounded-full border border-red-200 bg-red-100 px-4 py-1.5 text-sm font-bold text-red-700 shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2">
            {summary.violations} Violations Found
          </div>
          <div className="inline-flex items-center rounded-full border border-amber-300 bg-transparent px-4 py-1.5 text-sm font-bold text-amber-600 shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2">
            {summary.total_exposure} Exposure
          </div>
        </motion.div>
      </div>
    </section>
  )
}
