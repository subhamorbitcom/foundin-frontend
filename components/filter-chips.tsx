'use client'

import { motion } from 'framer-motion'

const CHIPS = [
  { label: 'All', value: 'ALL' },
  { label: '✦ New', value: 'NEW' },
  { label: '↑ Price Increase', value: 'INCREASE' },
  { label: '↓ Price Decrease', value: 'DECREASE' },
  { label: '— Unchanged', value: 'UNCHANGED' },
]

interface FilterChipsProps {
  active: string
  onChange: (v: string) => void
}

export function FilterChips({ active, onChange }: FilterChipsProps) {
  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-3">
      <div className="flex flex-wrap gap-2">
        {CHIPS.map((chip) => {
          const isActive = active === chip.value
          return (
            <motion.button
              key={chip.value}
              whileTap={{ scale: 0.96 }}
              onClick={() => onChange(chip.value)}
              className={`
                px-4 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200
                ${
                  isActive
                    ? 'bg-[#1E3A8A] text-white border-[#1E3A8A] shadow-sm'
                    : 'bg-white text-slate-500 border-slate-200 hover:border-[#1E3A8A]/40 hover:text-[#1E3A8A]'
                }
              `}
            >
              {chip.label}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
