'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft, Briefcase, Eye } from 'lucide-react'

export function CaseStudyNav() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm"
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
        {/* Left: Brand */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-[#1E3A8A] transition"
          >
            <ArrowLeft size={15} />
            <span className="hidden sm:inline">Back to Watchover</span>
          </Link>
          <div className="h-5 w-px bg-slate-200" />
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#1E3A8A] flex items-center justify-center">
              <Briefcase size={13} className="text-white" />
            </div>
            <div>
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block leading-none">
                Portfolio Case Study
              </span>
              <span className="text-sm font-bold text-[#1E3A8A] leading-tight">
                Eris Healthcare Audit
              </span>
            </div>
          </div>
        </div>

        {/* Right: CTA */}
        <Link
          href="/contact"
          className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#1E3A8A] rounded-lg hover:bg-[#1E40AF] transition shadow-sm"
        >
          <Eye size={13} />
          <span className="hidden sm:inline">Run Your Free Audit</span>
        </Link>
      </div>

      {/* Portfolio badge strip */}
      <div className="bg-[#1E3A8A]">
        <div className="max-w-[1280px] mx-auto px-6 py-1 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
          <span className="text-[10px] text-white/70 font-medium tracking-wide">
            DPCO Compliance Audit · Eris Healthcare Pvt. Ltd. · May 2026 · 40 Products Analyzed
          </span>
        </div>
      </div>
    </motion.header>
  )
}
