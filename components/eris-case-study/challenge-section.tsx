'use client'

import { motion } from 'framer-motion'
import { AlertTriangle, TrendingDown, Clock } from 'lucide-react'

export function ChallengeSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[#64748B] mb-3 block">
            The Problem
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1E3A8A] mb-10">The Challenge</h2>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8 items-start">
          {/* Icon column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-1 flex justify-center md:justify-start"
          >
            <div className="w-24 h-24 rounded-3xl bg-amber-50 border border-amber-100 flex items-center justify-center flex-shrink-0">
              <AlertTriangle size={40} className="text-amber-400" />
            </div>
          </motion.div>

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-4 space-y-4"
          >
            <p className="text-[#333333] leading-relaxed text-base">
              Pharmaceutical companies face <strong>constant updates</strong> to DPCO ceiling prices.
              The NPPA revises prices annually based on the Wholesale Price Index (WPI), and
              individual retail price fixations can occur at any time. A small overcharge — even a
              few rupees per pack — can accumulate into <strong>crores in penalties</strong> due to
              15% interest and up to 100% penalty under DPCO 2013.
            </p>
            <p className="text-[#333333] leading-relaxed text-base">
              Eris Healthcare, like many mid-sized manufacturers, needed to verify their entire
              portfolio against the <strong>latest April 2026 NPPA revisions</strong> to avoid
              costly surprises. Manual Excel comparison across 40 products was error-prone,
              time-consuming, and left the compliance team uncertain about their exposure.
            </p>

            {/* Pain-point chips */}
            <div className="flex flex-wrap gap-3 pt-2">
              {[
                { icon: TrendingDown, text: 'WPI-linked annual price revisions', color: 'text-[#1E3A8A] bg-blue-50 border-blue-100' },
                { icon: Clock, text: '15% p.a. interest on overcharges', color: 'text-red-600 bg-red-50 border-red-100' },
                { icon: AlertTriangle, text: '100% penalty under DPCO 2013', color: 'text-amber-600 bg-amber-50 border-amber-100' },
              ].map(({ icon: Icon, text, color }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-semibold ${color}`}
                >
                  <Icon size={13} />
                  {text}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
