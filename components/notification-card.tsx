'use client'

import { motion } from 'framer-motion'
import { format, parseISO } from 'date-fns'
import { ArrowRight, FileText } from 'lucide-react'
import { Notification } from '@/lib/api-client'
import {
  formatPrice,
  calcPctChange,
  getChangeBorderColor,
  getChangeColor,
  getChangeLabel,
} from '@/lib/utils'

interface NotificationCardProps {
  notification: Notification
  index: number
  onSelect: (id: number) => void
}

export function NotificationCard({ notification: n, index, onSelect }: NotificationCardProps) {
  const borderColor = getChangeBorderColor(n.change_type)
  const changeColor = getChangeColor(n.change_type)
  const pct = calcPctChange(n.old_ceiling_price_ptr, n.new_ceiling_price_ptr)

  let formattedDate = n.notification_date
  try {
    formattedDate = format(parseISO(n.notification_date), 'dd MMM yyyy')
  } catch {}

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.4) }}
      className="card-hover bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col"
      style={{ borderLeftWidth: 4, borderLeftColor: borderColor }}
    >
      {/* Header */}
      <div className="px-5 pt-4 pb-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide truncate">
            {n.notification_number}
          </p>
          <p className="text-[11px] text-slate-400 mt-0.5">{formattedDate}</p>
        </div>
        <span
          className="flex-shrink-0 text-[9px] font-bold px-2.5 py-1 rounded-full uppercase"
          style={{ background: changeColor + '15', color: changeColor }}
        >
          {getChangeLabel(n.change_type)}
        </span>
      </div>

      {/* Drug name */}
      <div className="px-5 pb-2">
        <h3 className="text-[16px] font-bold text-[#1E3A8A] leading-snug line-clamp-2">
          {n.drug_name}
        </h3>
        <p className="text-[12px] text-slate-500 mt-0.5">
          {n.strength} &middot; {n.dosage_form}
        </p>
      </div>

      {/* Price row */}
      <div className="px-5 pb-4 flex items-end gap-3 flex-1">
        <div className="flex-1">
          {n.old_ceiling_price_ptr !== null && (
            <div className="flex items-center gap-1.5 mb-1">
              <span className="text-[11px] text-slate-400 line-through">
                {formatPrice(n.old_ceiling_price_ptr)}
              </span>
              <ArrowRight size={10} className="text-slate-300" />
              <span className="text-[14px] font-bold" style={{ color: changeColor }}>
                {formatPrice(n.new_ceiling_price_ptr)}
              </span>
            </div>
          )}
          {n.old_ceiling_price_ptr === null && (
            <div className="mb-1">
              <span className="text-[14px] font-bold" style={{ color: changeColor }}>
                {formatPrice(n.new_ceiling_price_ptr)}
              </span>
              <span className="text-[11px] text-slate-400 ml-1">/ unit (MRP ceiling)</span>
            </div>
          )}
          {pct !== null && (
            <span
              className="text-[10px] font-bold px-2 py-0.5 rounded-full"
              style={{ background: changeColor + '18', color: changeColor }}
            >
              {pct > 0 ? '+' : ''}
              {pct.toFixed(1)}%
            </span>
          )}
        </div>

        {n.gst_rate && (
          <span className="text-[10px] text-slate-400 flex-shrink-0">
            GST {n.gst_rate}%
          </span>
        )}
      </div>

      {/* Remarks */}
      {n.remarks && (
        <div className="px-5 pb-3">
          <p className="text-[11px] text-slate-400 italic truncate">{n.remarks}</p>
        </div>
      )}

      {/* Footer */}
      <div className="border-t border-slate-100 px-5 py-3 flex items-center justify-between">
        <span className="text-[10px] text-slate-400 flex items-center gap-1">
          <FileText size={10} />
          {n.source === 'gazette' ? 'Official Gazette' : n.source}
        </span>
        <button
          onClick={() => onSelect(n.id)}
          className="text-[11px] font-semibold text-[#1E3A8A] hover:underline flex items-center gap-1 transition"
        >
          Details →
        </button>
      </div>
    </motion.div>
  )
}
