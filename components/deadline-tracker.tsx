'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, AlertTriangle, Eye, CheckCircle } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import { DeadlineItem } from '@/lib/api-client'
import { formatPrice } from '@/lib/utils'

interface DeadlineTrackerProps {
  deadlines: DeadlineItem[] | undefined
  isLoading: boolean
  onSelect: (id: number) => void
}

function Countdown({ deadline_date }: { deadline_date: string }) {
  const [text, setText] = useState('')

  useEffect(() => {
    function update() {
      const deadline = new Date(deadline_date + 'T23:59:59')
      const now = new Date()
      const diff = deadline.getTime() - now.getTime()
      if (diff <= 0) {
        setText('Expired')
        return
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      setText(`${days}d ${hours}h ${mins}m`)
    }
    update()
    const interval = setInterval(update, 60000)
    return () => clearInterval(interval)
  }, [deadline_date])

  return <span className="font-mono tabular-nums">{text}</span>
}

function urgencyConfig(urgency: string) {
  if (urgency === 'high')
    return { bg: 'bg-red-50', border: 'border-l-red-500', text: 'text-red-600', badge: 'bg-red-100 text-red-700' }
  if (urgency === 'medium')
    return { bg: 'bg-amber-50', border: 'border-l-amber-500', text: 'text-amber-600', badge: 'bg-amber-100 text-amber-700' }
  return { bg: 'bg-green-50', border: 'border-l-green-500', text: 'text-green-600', badge: 'bg-green-100 text-green-700' }
}

export function DeadlineTracker({ deadlines, isLoading, onSelect }: DeadlineTrackerProps) {
  const hasHigh = deadlines?.some((d) => d.urgency === 'high')
  const top5 = deadlines?.slice(0, 5) ?? []

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.05 }}
      className="max-w-[1280px] mx-auto px-4 md:px-6 py-3"
    >
      <div
        className={`bg-white border rounded-2xl shadow-sm overflow-hidden transition-colors ${
          hasHigh ? 'border-red-200' : 'border-amber-200'
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between px-5 py-4 border-b ${
            hasHigh ? 'bg-red-50/60 border-red-100' : 'bg-amber-50/40 border-amber-100'
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                hasHigh ? 'bg-red-100' : 'bg-amber-100'
              }`}
            >
              <Clock size={16} className={hasHigh ? 'text-red-600' : 'text-amber-600'} />
            </div>
            <div>
              <h2 className="text-[15px] font-bold text-[#1E3A8A] leading-tight">
                ⏳ Compliance Deadlines
              </h2>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Price implementation required within 15 days of notification
              </p>
            </div>
          </div>
          {!isLoading && (
            <span
              className={`text-[11px] font-semibold px-3 py-1 rounded-full ${
                hasHigh ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
              }`}
            >
              {top5.length} upcoming
            </span>
          )}
        </div>

        {/* Content */}
        <div className="px-5 py-4">
          {isLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-14 bg-slate-100 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : top5.length === 0 ? (
            <div className="flex items-center gap-2 py-3 text-green-600">
              <CheckCircle size={16} />
              <p className="text-sm font-medium">No upcoming deadlines – all caught up!</p>
            </div>
          ) : (
            <div className="space-y-2">
              <AnimatePresence>
                {top5.map((d, i) => {
                  const cfg = urgencyConfig(d.urgency)
                  return (
                    <motion.div
                      key={d.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ delay: i * 0.06 }}
                      className={`flex items-center gap-3 p-3 rounded-xl border-l-4 ${cfg.bg} ${cfg.border}`}
                    >
                      {d.urgency === 'high' && (
                        <AlertTriangle size={15} className="text-red-500 flex-shrink-0" />
                      )}

                      {/* Drug info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-bold text-[#1E3A8A] truncate">
                          {d.drug_name}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {d.strength} · {d.dosage_form} · {formatPrice(d.new_ceiling_price_ptr)}/unit
                        </p>
                      </div>

                      {/* Deadline info */}
                      <div className="flex-shrink-0 text-right hidden sm:block">
                        <p className="text-[11px] text-slate-500">Deadline</p>
                        <p className="text-[12px] font-semibold text-slate-700">
                          {format(parseISO(d.deadline_date), 'dd MMM')}
                        </p>
                      </div>

                      {/* Countdown */}
                      <div className={`flex-shrink-0 text-right ${cfg.text}`}>
                        <p className="text-[10px] font-medium uppercase tracking-wide">Time Left</p>
                        <p className="text-[13px] font-bold">
                          <Countdown deadline_date={d.deadline_date} />
                        </p>
                      </div>

                      {/* Days remaining badge */}
                      <span
                        className={`flex-shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-full ${cfg.badge}`}
                      >
                        {d.days_remaining}d
                      </span>

                      {/* View button */}
                      <button
                        onClick={() => onSelect(d.id)}
                        className="flex-shrink-0 p-1.5 rounded-lg text-slate-400 hover:text-[#1E3A8A] hover:bg-white transition"
                      >
                        <Eye size={14} />
                      </button>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
