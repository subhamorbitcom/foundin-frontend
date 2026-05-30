'use client'

import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { CalendarDays, Pill, ArrowRight, ExternalLink } from 'lucide-react'
import { Notification } from '@/lib/api-client'
import { getChangeBorderColor, getChangeColor, getChangeLabel, formatPrice } from '@/lib/utils'

interface TodayWidgetProps {
  data: Notification[] | undefined
  isLoading: boolean
  onSelect: (id: number) => void
}

export function TodayWidget({ data, isLoading, onSelect }: TodayWidgetProps) {
  const today = format(new Date(), 'dd MMM yyyy')
  const count = data?.length ?? 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="max-w-[1280px] mx-auto px-4 md:px-6 py-3"
    >
      <div className="bg-white border border-amber-200 rounded-2xl shadow-sm overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-amber-100 bg-amber-50/60">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center">
              <CalendarDays size={16} className="text-amber-600" />
            </div>
            <div>
              <h2 className="text-[15px] font-bold text-[#1E3A8A] leading-tight">
                📅 Today's NPPA Notifications
              </h2>
              <p className="text-[11px] text-slate-500 mt-0.5">{today}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isLoading ? (
              <div className="w-20 h-5 bg-amber-100 rounded animate-pulse" />
            ) : (
              <span
                className={`text-[11px] font-semibold px-3 py-1 rounded-full ${
                  count > 0
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                {count > 0 ? `${count} notification${count !== 1 ? 's' : ''} today` : 'None today'}
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="px-5 py-4">
          {isLoading ? (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-48 h-24 bg-slate-100 rounded-xl animate-pulse"
                />
              ))}
            </div>
          ) : count === 0 ? (
            <div className="text-center py-4">
              <p className="text-sm text-slate-400">
                No new notifications today. Check back later or upload a PDF.
              </p>
            </div>
          ) : (
            <div className="flex gap-3 overflow-x-auto pb-2 scroll-snap-x">
              {data!.map((n, i) => {
                const borderColor = getChangeBorderColor(n.change_type)
                const changeColor = getChangeColor(n.change_type)
                return (
                  <motion.button
                    key={n.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    onClick={() => onSelect(n.id)}
                    className="scroll-snap-item flex-shrink-0 w-52 bg-white border rounded-xl p-3 text-left hover:shadow-md transition-all group"
                    style={{ borderColor, borderWidth: 1, borderLeftWidth: 3 }}
                  >
                    <div className="flex items-start justify-between gap-1 mb-2">
                      <span
                        className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded"
                        style={{ background: changeColor + '18', color: changeColor }}
                      >
                        {getChangeLabel(n.change_type)}
                      </span>
                      <ExternalLink
                        size={11}
                        className="text-slate-300 group-hover:text-slate-500 transition mt-0.5"
                      />
                    </div>
                    <p className="text-[13px] font-bold text-[#1E3A8A] leading-snug line-clamp-2">
                      {n.drug_name}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {n.strength} · {n.dosage_form}
                    </p>
                    <div className="flex items-center gap-1 mt-2">
                      {n.old_ceiling_price_ptr && (
                        <>
                          <span className="text-[11px] text-slate-400 line-through">
                            {formatPrice(n.old_ceiling_price_ptr)}
                          </span>
                          <ArrowRight size={10} className="text-slate-300" />
                        </>
                      )}
                      <span className="text-[12px] font-bold" style={{ color: changeColor }}>
                        {formatPrice(n.new_ceiling_price_ptr)}
                      </span>
                    </div>
                  </motion.button>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
