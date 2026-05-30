'use client'

import { motion } from 'framer-motion'

export function LiveIndicator() {
  return (
    <div className="flex items-center gap-1.5">
      <motion.div
        className="w-2 h-2 rounded-full bg-green-500"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [1, 0.7, 1],
          boxShadow: [
            '0 0 0 0 rgba(34,197,94,0.5)',
            '0 0 0 4px rgba(34,197,94,0)',
            '0 0 0 0 rgba(34,197,94,0)',
          ],
        }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      />
      <span className="text-[10px] font-medium text-slate-500 uppercase tracking-wide">
        Live
      </span>
    </div>
  )
}
