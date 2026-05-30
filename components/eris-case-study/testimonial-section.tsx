'use client'

import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

export function TestimonialSection() {
  return (
    <section className="py-16 bg-[#F8FAFC]">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Big quote icon */}
          <div className="flex justify-center mb-6">
            <Quote size={56} className="text-[#1E3A8A] opacity-20" />
          </div>

          {/* Quote text */}
          <blockquote className="text-xl md:text-2xl font-medium text-[#1E3A8A] leading-relaxed mb-6">
            "Thanks to Foundin, we immediately corrected 8 overpriced products, reducing our
            potential DPCO liability from ₹2.47 Cr to near zero. The board was impressed with the
            clarity and precision of the reports."
          </blockquote>

          {/* Attribution */}
          <p className="text-sm text-[#64748B] font-medium">
            — Compliance Head, Eris Healthcare{' '}
            <span className="text-xs">(anonymized)</span>
          </p>

          {/* Impact stats */}
          <div className="mt-10 grid grid-cols-3 gap-6">
            {[
              { value: '8', label: 'Products Corrected', color: 'text-[#1E3A8A]' },
              { value: '₹2.47 Cr', label: 'Liability Eliminated', color: 'text-[#22C55E]' },
              { value: '72 hrs', label: 'Time to Deliver', color: 'text-amber-600' },
            ].map(({ value, label, color }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm"
              >
                <p className={`text-2xl font-extrabold ${color}`}>{value}</p>
                <p className="text-xs text-[#64748B] mt-1">{label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
