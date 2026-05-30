'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Zap } from 'lucide-react'

export function CtaSection() {
  return (
    <section className="py-0">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-[#1E3A8A] relative overflow-hidden"
      >
        {/* Decorative blobs */}
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-white/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-white/3" />

        <div className="relative max-w-[1280px] mx-auto px-4 md:px-6 py-16 text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6"
          >
            <Zap size={12} className="text-amber-400" />
            <span className="text-xs font-semibold text-white/80">Free Limited Audit Available</span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight"
          >
            Ready to Discover Your Hidden Risks?
          </motion.h2>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-lg max-w-xl mx-auto mb-10"
          >
            Get a free limited audit of your product portfolio and see exactly where you stand — no
            spreadsheets, no guesswork.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/contact"
              className="flex items-center gap-2 px-8 py-4 bg-white text-[#1E3A8A] font-bold rounded-xl hover:bg-slate-50 transition shadow-xl text-base"
            >
              Request Your Free Audit
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/"
              className="flex items-center gap-2 px-8 py-4 border border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition text-base"
            >
              View Live Dashboard
            </Link>
          </motion.div>

          {/* Small print */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
            className="mt-6 text-white/40 text-sm"
          >
            No commitment. Results in 48 hours. DPCO 2013 compliant methodology.
          </motion.p>
        </div>
      </motion.div>
    </section>
  )
}
