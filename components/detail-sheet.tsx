'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuery, useMutation } from '@tanstack/react-query'
import { format, parseISO } from 'date-fns'
import {
  X,
  ExternalLink,
  Bell,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  FileText,
  Activity,
} from 'lucide-react'
import { toast } from 'sonner'
import { api, DrugHistoryItem, Notification } from '@/lib/api-client'
import { formatPrice, calcPctChange, getChangeColor, getChangeBorderColor, getChangeLabel } from '@/lib/utils'

interface DetailSheetProps {
  notificationId: number | null
  onClose: () => void
}

function TimelineItem({
  item,
  isCurrent,
}: {
  item: DrugHistoryItem
  isCurrent: boolean
}) {
  const color = getChangeColor(item.change_type)
  let formattedDate = item.notification_date
  try {
    formattedDate = format(parseISO(item.notification_date), 'dd MMM yyyy')
  } catch {}

  return (
    <div className="flex gap-3">
      <div className="flex flex-col items-center">
        <div
          className="w-3 h-3 rounded-full border-2 mt-0.5 flex-shrink-0"
          style={{
            borderColor: color,
            background: isCurrent ? color : 'white',
          }}
        />
        <div className="w-px flex-1 bg-slate-200 mt-1" />
      </div>
      <div className={`pb-5 flex-1 ${isCurrent ? 'opacity-100' : 'opacity-70'}`}>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] text-slate-400">{formattedDate}</span>
          <span
            className="text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase"
            style={{ background: color + '18', color }}
          >
            {item.change_type}
          </span>
          {isCurrent && (
            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#1E3A8A]/10 text-[#1E3A8A]">
              Current
            </span>
          )}
        </div>
        <p className="text-[14px] font-bold mt-0.5" style={{ color: isCurrent ? '#1E3A8A' : '#333' }}>
          {formatPrice(item.ceiling_price_ptr)}
          <span className="text-[11px] font-normal text-slate-400 ml-1">/ unit</span>
        </p>
        {item.notification_number && (
          <p className="text-[10px] text-slate-400 mt-0.5">{item.notification_number}</p>
        )}
      </div>
    </div>
  )
}

export function DetailSheet({ notificationId, onClose }: DetailSheetProps) {
  const [email, setEmail] = useState('')
  const [showEmailInput, setShowEmailInput] = useState(false)

  const { data: notification, isLoading } = useQuery({
    queryKey: ['notification', notificationId],
    queryFn: () => api.getNotificationById(notificationId!),
    enabled: !!notificationId,
    staleTime: 2 * 60 * 1000,
  })

  const { data: historyData, isLoading: historyLoading } = useQuery({
    queryKey: ['drug-history', notification?.drug_name, notification?.strength, notification?.dosage_form],
    queryFn: () =>
      api.getDrugHistory(
        notification!.drug_name,
        notification!.strength,
        notification!.dosage_form
      ),
    enabled: !!notification,
    staleTime: 2 * 60 * 1000,
  })

  const subscribeMutation = useMutation({
    mutationFn: (email: string) => api.subscribe(email),
    onSuccess: (data) => {
      toast.success(data.message)
      setEmail('')
      setShowEmailInput(false)
    },
    onError: () => toast.error('Failed to set alert. Try again.'),
  })

  if (!notificationId) return null

  const n = notification
  const changeColor = n ? getChangeColor(n.change_type) : '#64748B'
  const borderColor = n ? getChangeBorderColor(n.change_type) : '#64748B'
  const pct = n ? calcPctChange(n.old_ceiling_price_ptr, n.new_ceiling_price_ptr) : null

  let formattedDate = n?.notification_date ?? ''
  try {
    if (n) formattedDate = format(parseISO(n.notification_date), 'dd MMMM yyyy')
  } catch {}

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex justify-end"
        aria-modal="true"
        role="dialog"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"
          onClick={onClose}
        />

        {/* Panel */}
        <motion.aside
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          className="relative w-full max-w-md bg-white shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div
            className="border-b border-slate-100 px-6 py-5 flex items-start justify-between"
            style={{ borderLeftWidth: 4, borderLeftColor: borderColor }}
          >
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                {isLoading ? '…' : n?.notification_number}
              </p>
              <h2 className="text-[18px] font-bold text-[#1E3A8A] mt-0.5 leading-tight">
                {isLoading ? 'Loading…' : n?.drug_name}
              </h2>
              {n && (
                <p className="text-[12px] text-slate-500 mt-0.5">
                  {n.strength} · {n.dosage_form}
                </p>
              )}
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-slate-100 transition text-slate-400"
            >
              <X size={18} />
            </button>
          </div>

          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
            {isLoading ? (
              <div className="space-y-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="h-10 bg-slate-100 rounded-xl animate-pulse" />
                ))}
              </div>
            ) : n ? (
              <>
                {/* Change badge */}
                <div className="flex items-center gap-3">
                  <span
                    className="text-[11px] font-bold px-3 py-1.5 rounded-full"
                    style={{ background: changeColor + '18', color: changeColor }}
                  >
                    {getChangeLabel(n.change_type)}
                  </span>
                  <span className="text-[11px] text-slate-400">{formattedDate}</span>
                </div>

                {/* Price block */}
                <div className="bg-slate-50 rounded-2xl p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-3">
                    Ceiling Price (PTR)
                  </p>
                  <div className="flex items-end gap-3">
                    {n.old_ceiling_price_ptr !== null && (
                      <div className="text-center">
                        <p className="text-[10px] text-slate-400 mb-0.5">Previous</p>
                        <p className="text-[18px] font-bold text-slate-400 line-through">
                          {formatPrice(n.old_ceiling_price_ptr)}
                        </p>
                      </div>
                    )}
                    {n.old_ceiling_price_ptr !== null && (
                      <ArrowRight size={18} className="text-slate-300 mb-1" />
                    )}
                    <div className="text-center">
                      <p className="text-[10px] font-semibold mb-0.5" style={{ color: changeColor }}>
                        New Ceiling
                      </p>
                      <p className="text-[28px] font-bold" style={{ color: changeColor }}>
                        {formatPrice(n.new_ceiling_price_ptr)}
                      </p>
                    </div>
                    {pct !== null && (
                      <span
                        className="text-[12px] font-bold px-2 py-1 rounded-lg mb-1"
                        style={{ background: changeColor + '18', color: changeColor }}
                      >
                        {pct > 0 ? '+' : ''}
                        {pct.toFixed(2)}%
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-2">
                    GST Rate: {n.gst_rate}% &middot; Source:{' '}
                    {n.source === 'gazette' ? 'Official Gazette' : n.source}
                  </p>
                </div>

                {/* Details */}
                <div className="space-y-2.5">
                  {[
                    { label: 'Drug Name', value: n.drug_name },
                    { label: 'Strength', value: n.strength },
                    { label: 'Dosage Form', value: n.dosage_form },
                    {
                      label: 'Notification Date',
                      value: formattedDate,
                    },
                    n.remarks
                      ? { label: 'Remarks', value: n.remarks }
                      : null,
                  ]
                    .filter(Boolean)
                    .map((field) => (
                      <div key={field!.label} className="flex items-start gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400 w-28 flex-shrink-0 pt-0.5">
                          {field!.label}
                        </span>
                        <span className="text-[13px] text-[#333] font-medium">{field!.value}</span>
                      </div>
                    ))}
                </div>

                {/* Gazette PDF link (placeholder) */}
                <a
                  href="#"
                  className="flex items-center gap-2 text-[12px] text-[#1E3A8A] font-semibold hover:underline"
                  onClick={(e) => e.preventDefault()}
                >
                  <FileText size={13} />
                  View Original Gazette PDF
                  <ExternalLink size={11} />
                </a>

                {/* Historical MRP Timeline */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Activity size={14} className="text-[#1E3A8A]" />
                    <p className="text-[13px] font-bold text-[#1E3A8A]">
                      Historical MRP Timeline
                    </p>
                  </div>
                  {historyLoading ? (
                    <div className="space-y-3">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="h-10 bg-slate-100 rounded-lg animate-pulse" />
                      ))}
                    </div>
                  ) : historyData?.history && historyData.history.length > 0 ? (
                    <div className="pl-1">
                      {historyData.history.map((item, idx) => (
                        <TimelineItem
                          key={idx}
                          item={item}
                          isCurrent={
                            item.notification_date === n.notification_date &&
                            item.ceiling_price_ptr === n.new_ceiling_price_ptr
                          }
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="text-[12px] text-slate-400">No historical data available.</p>
                  )}
                </div>

                {/* Set Alert */}
                <div className="bg-[#1E3A8A]/5 rounded-2xl p-4">
                  <p className="text-[12px] font-bold text-[#1E3A8A] mb-2">
                    🔔 Price Change Alerts
                  </p>
                  {showEmailInput ? (
                    <div className="flex gap-2">
                      <input
                        type="email"
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="flex-1 text-sm px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30"
                      />
                      <button
                        onClick={() => email && subscribeMutation.mutate(email)}
                        disabled={subscribeMutation.isPending}
                        className="px-4 py-2 bg-[#1E3A8A] text-white text-xs font-semibold rounded-lg hover:bg-[#1E40AF] transition disabled:opacity-50"
                      >
                        {subscribeMutation.isPending ? '…' : 'Alert'}
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setShowEmailInput(true)}
                      className="flex items-center gap-2 text-[11px] font-semibold text-[#1E3A8A] border border-[#1E3A8A]/30 rounded-lg px-3 py-2 hover:bg-[#1E3A8A]/5 transition"
                    >
                      <Bell size={12} />
                      Set Alert for this drug
                    </button>
                  )}
                </div>
              </>
            ) : (
              <p className="text-sm text-slate-400">Notification not found.</p>
            )}
          </div>
        </motion.aside>
      </div>
    </AnimatePresence>
  )
}
