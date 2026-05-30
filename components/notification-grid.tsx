'use client'

import { useEffect } from 'react'
import { useInView } from 'react-intersection-observer'
import { Loader2 } from 'lucide-react'
import { NotificationCard } from './notification-card'
import { Notification } from '@/lib/api-client'

interface NotificationGridProps {
  pages: { data: Notification[]; total: number; page: number; per_page: number }[] | undefined
  isLoading: boolean
  isFetchingNextPage: boolean
  hasNextPage: boolean | undefined
  fetchNextPage: () => void
  onSelect: (id: number) => void
}

export function NotificationGrid({
  pages,
  isLoading,
  isFetchingNextPage,
  hasNextPage,
  fetchNextPage,
  onSelect,
}: NotificationGridProps) {
  const { ref, inView } = useInView({ rootMargin: '200px', threshold: 0 })

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage()
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage])

  const allNotifications = pages?.flatMap((p) => p.data) ?? []

  if (isLoading) {
    return (
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="h-44 bg-slate-100 rounded-2xl animate-pulse" />
        ))}
      </div>
    )
  }

  if (allNotifications.length === 0) {
    return (
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-16 text-center">
        <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">📋</span>
        </div>
        <p className="text-slate-400 text-sm">No notifications match your filters.</p>
      </div>
    )
  }

  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-4">
      <div className="flex items-center justify-between mb-4">
        <p className="text-[12px] text-slate-400">
          Showing <span className="font-semibold text-slate-600">{allNotifications.length}</span>
          {' '}of{' '}
          <span className="font-semibold text-slate-600">{pages?.[0]?.total ?? 0}</span> notifications
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {allNotifications.map((n, i) => (
          <NotificationCard
            key={n.id}
            notification={n}
            index={i}
            onSelect={onSelect}
          />
        ))}
      </div>

      {/* Sentinel for infinite scroll */}
      <div ref={ref} className="flex justify-center py-8">
        {isFetchingNextPage && (
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <Loader2 size={16} className="animate-spin" />
            Loading more…
          </div>
        )}
        {!hasNextPage && allNotifications.length > 0 && (
          <p className="text-[11px] text-slate-300">All notifications loaded</p>
        )}
      </div>
    </div>
  )
}
