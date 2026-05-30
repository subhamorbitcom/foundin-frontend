'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Bell, BarChart2 } from 'lucide-react'
import { useCountUp } from '@/hooks/use-count-up'
import { Stats } from '@/lib/api-client'

function AnimatedNumber({ value, color }: { value: number; color?: string }) {
  const [display, setDisplay] = useState(0)
  const spring = useCountUp(value)

  useEffect(() => {
    const unsubscribe = spring.on('change', (v) => setDisplay(Math.round(v)))
    return unsubscribe
  }, [spring])

  return (
    <p className="text-[22px] font-bold leading-none mt-1" style={{ color: color ?? '#333333' }}>
      {display.toLocaleString()}
    </p>
  )
}

interface StatsBarProps {
  stats: Stats | undefined
  isLoading: boolean
}

export function StatsBar({ stats, isLoading }: StatsBarProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-[1280px] mx-auto px-4 md:px-6 py-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-20 bg-slate-100 rounded-2xl animate-pulse" />
        ))}
      </div>
    )
  }

  const cards = [
    {
      label: 'Total Notifications',
      value: stats?.total_notifications ?? 0,
      icon: <BarChart2 size={18} />,
      borderColor: '#1E3A8A',
      valueColor: '#1E3A8A',
      delay: 0,
    },
    {
      label: 'This Week',
      value: stats?.this_week ?? 0,
      icon: <Bell size={18} />,
      borderColor: '#64748B',
      valueColor: '#333333',
      delay: 0.05,
    },
    {
      label: 'Price Increases',
      value: stats?.price_increases ?? 0,
      icon: <TrendingUp size={18} />,
      borderColor: '#EF4444',
      valueColor: '#EF4444',
      delay: 0.1,
    },
    {
      label: 'Price Decreases',
      value: stats?.price_decreases ?? 0,
      icon: <TrendingDown size={18} />,
      borderColor: '#22C55E',
      valueColor: '#22C55E',
      delay: 0.15,
    },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-[1280px] mx-auto px-4 md:px-6 py-2">
      {cards.map((card) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: card.delay }}
          className="card-hover bg-white border border-slate-200 rounded-2xl p-5 flex items-start gap-4 shadow-sm"
          style={{ borderLeftWidth: 4, borderLeftColor: card.borderColor }}
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: card.borderColor + '18' }}
          >
            <span style={{ color: card.borderColor }}>{card.icon}</span>
          </div>
          <div className="min-w-0">
            <p className="text-[9px] font-semibold uppercase tracking-widest text-slate-500 mb-0.5">
              {card.label}
            </p>
            <AnimatedNumber value={card.value} color={card.valueColor} />
          </div>
        </motion.div>
      ))}
    </div>
  )
}
