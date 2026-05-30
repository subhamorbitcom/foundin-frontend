'use client'

import { motion } from 'framer-motion'
import { ArrowRight, AlertTriangle, Eye, TrendingUp } from 'lucide-react'
import { Notification } from '@/lib/api-client'
import { useMouseParallax } from '@/hooks/use-mouse-parallax'
import { formatPrice, calcPctChange, getChangeColor } from '@/lib/utils'

interface FloatingWidgetsProps {
  latestData: Notification[] | undefined
  onSelect: (id: number) => void
}

export function FloatingWidgets({ latestData, onSelect }: FloatingWidgetsProps) {
  const containerRef = useMouseParallax()
  const latest = latestData?.[0]

  // Find a spike: INCREASE > 10%
  const spike = latestData?.find((n) => {
    if (n.change_type !== 'INCREASE' || !n.old_ceiling_price_ptr) return false
    const pct = calcPctChange(n.old_ceiling_price_ptr, n.new_ceiling_price_ptr)
    return pct !== null && pct > 10
  })

  if (!latest) return null

  const latestPct = calcPctChange(latest.old_ceiling_price_ptr, latest.new_ceiling_price_ptr)
  const latestColor = getChangeColor(latest.change_type)

  return (
    <div
      ref={containerRef}
      className="max-w-[1280px] mx-auto px-4 md:px-6 py-2 pointer-events-none"
    >
      <div className="flex flex-wrap gap-4 justify-end pointer-events-auto">
        {/* Latest Revision Widget */}
        {latest && (
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            style={{
              transform: `perspective(600px) rotateX(calc(var(--mouse-y, 0) * 3deg)) rotateY(calc(var(--mouse-x, 0) * 3deg))`,
            }}
            className="glass border border-slate-200 rounded-2xl shadow-lg p-4 max-w-xs w-full"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                Latest Revision
              </span>
              <span
                className="text-[9px] font-bold px-2 py-0.5 rounded-full"
                style={{ background: latestColor + '18', color: latestColor }}
              >
                {latest.change_type}
              </span>
            </div>
            <p className="text-[14px] font-bold text-[#1E3A8A] leading-snug mb-1">
              {latest.drug_name}
            </p>
            <p className="text-[11px] text-slate-500 mb-3">
              {latest.strength} · {latest.dosage_form}
            </p>
            <div className="flex items-center gap-2 mb-3">
              {latest.old_ceiling_price_ptr && (
                <>
                  <span className="text-[12px] text-slate-400 line-through">
                    {formatPrice(latest.old_ceiling_price_ptr)}
                  </span>
                  <ArrowRight size={12} className="text-slate-300" />
                </>
              )}
              <span className="text-[15px] font-bold" style={{ color: latestColor }}>
                {formatPrice(latest.new_ceiling_price_ptr)}
              </span>
              {latestPct !== null && (
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ background: latestColor + '18', color: latestColor }}
                >
                  {latestPct > 0 ? '+' : ''}
                  {latestPct.toFixed(1)}%
                </span>
              )}
            </div>
            <button
              onClick={() => onSelect(latest.id)}
              className="w-full text-[11px] font-semibold text-[#1E3A8A] border border-[#1E3A8A]/30 rounded-lg py-1.5 hover:bg-[#1E3A8A]/5 transition"
            >
              View Details
            </button>
          </motion.div>
        )}

        {/* Price Spike Alert Widget */}
        {spike && (() => {
          const spikePct = calcPctChange(spike.old_ceiling_price_ptr, spike.new_ceiling_price_ptr)
          return (
            <motion.div
              animate={{
                y: [0, -6, 0],
                boxShadow: [
                  '0 0 0 0 rgba(239,68,68,0)',
                  '0 0 0 4px rgba(239,68,68,0.2)',
                  '0 0 0 0 rgba(239,68,68,0)',
                ],
              }}
              transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
              className="glass border-2 border-red-400 rounded-2xl shadow-lg p-4 max-w-xs w-full"
            >
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle size={14} className="text-red-500" />
                <span className="text-[9px] font-bold uppercase tracking-widest text-red-500">
                  Price Spike Alert
                </span>
              </div>
              <p className="text-[13px] font-bold text-[#1E3A8A] leading-snug mb-1">
                {spike.drug_name}
              </p>
              <p className="text-[11px] text-slate-500 mb-2">
                {spike.strength} · {spike.dosage_form}
              </p>
              <div className="flex items-center gap-2">
                <TrendingUp size={14} className="text-red-500" />
                <span className="text-[18px] font-bold text-red-500">
                  +{spikePct?.toFixed(1)}%
                </span>
                <span className="text-[11px] text-slate-400">increase</span>
              </div>
              <button
                onClick={() => onSelect(spike.id)}
                className="mt-3 w-full text-[11px] font-semibold text-red-600 border border-red-300 rounded-lg py-1.5 hover:bg-red-50 transition flex items-center justify-center gap-1"
              >
                <Eye size={11} /> View Notification
              </button>
            </motion.div>
          )
        })()}
      </div>
    </div>
  )
}
