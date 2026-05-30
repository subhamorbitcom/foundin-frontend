'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, RefreshCw, Upload, Calendar, ShieldCheck } from 'lucide-react'
import { LiveIndicator } from './live-indicator'

interface TopBarProps {
  search: string
  onSearchChange: (v: string) => void
  dateFrom: string
  dateTo: string
  onDateFromChange: (v: string) => void
  onDateToChange: (v: string) => void
  onRefresh: () => void
  isRefreshing: boolean
  onUploadOpen: () => void
  /** Data provenance label from the /stats endpoint */
  dataSource?: string | null
}

export function TopBar({
  search,
  onSearchChange,
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
  onRefresh,
  isRefreshing,
  onUploadOpen,
  dataSource,
}: TopBarProps) {
  const [localSearch, setLocalSearch] = useState(search)

  useEffect(() => {
    const t = setTimeout(() => onSearchChange(localSearch), 300)
    return () => clearTimeout(t)
  }, [localSearch, onSearchChange])

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-3 flex flex-wrap items-center gap-3">
        {/* Left: Logo + Live */}
        <div className="flex items-center gap-3 min-w-0 flex-shrink-0">
          <div className="flex flex-col leading-tight">
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
              Foundin DPCO
            </span>
            <h1 className="text-xl font-bold text-[#1E3A8A] leading-none tracking-tight">
              NPPA Watchover
            </h1>
          </div>
          <LiveIndicator />
        </div>

        {/* Center: Search */}
        <div className="flex-1 min-w-[180px] max-w-md relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={15}
          />
          <input
            type="text"
            placeholder="Search drug name, notification…"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A] transition"
          />
        </div>

        {/* Right: date filters + actions */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Calendar size={13} />
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => onDateFromChange(e.target.value)}
              className="px-2 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A]"
            />
            <span className="text-slate-300">→</span>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => onDateToChange(e.target.value)}
              className="px-2 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A]"
            />
          </div>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onRefresh}
            disabled={isRefreshing}
            title="Check for new notifications (real data only)"
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1E3A8A] border border-[#1E3A8A]/30 rounded-lg hover:bg-[#1E3A8A]/5 transition disabled:opacity-50"
          >
            <RefreshCw
              size={13}
              className={isRefreshing ? 'animate-spin' : ''}
            />
            <span className="hidden sm:inline">Refresh</span>
          </motion.button>

          <a
            href="/eris-case-study"
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#1E3A8A] bg-blue-50 border border-blue-100 rounded-lg hover:bg-blue-100 transition shadow-sm"
          >
            <span className="hidden sm:inline">View Case Study</span>
          </a>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onUploadOpen}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#1E3A8A] rounded-lg hover:bg-[#1E40AF] transition shadow-sm"
          >
            <Upload size={13} />
            <span className="hidden sm:inline">Upload PDF</span>
          </motion.button>
        </div>
      </div>

      {/* Data-source integrity badge */}
      {dataSource && (
        <div className="border-t border-slate-100 bg-[#F0F4FF]">
          <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-1.5 flex items-center gap-1.5">
            <ShieldCheck size={12} className="text-[#1E3A8A] flex-shrink-0" />
            <span className="text-[11px] font-medium text-[#1E3A8A]">
              {dataSource}
            </span>
          </div>
        </div>
      )}
    </header>
  )
}
