'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import { useQuery, useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { Upload } from 'lucide-react'
import { api } from '@/lib/api-client'
import { TopBar } from './top-bar'
import { TodayWidget } from './today-widget'
import { DeadlineTracker } from './deadline-tracker'
import { StatsBar } from './stats-bar'
import { FilterChips } from './filter-chips'
import { FloatingWidgets } from './floating-widgets'
import { NotificationGrid } from './notification-grid'
import { DetailSheet } from './detail-sheet'
import { UploadPDFModal } from './upload-pdf-modal'

export function WatchtowerDashboard() {
  const queryClient = useQueryClient()

  // Filter state
  const [search, setSearch] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [activeFilter, setActiveFilter] = useState('ALL')
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [uploadOpen, setUploadOpen] = useState(false)

  // Track previous latest count for toast alerts
  const prevLatestCount = useRef<number>(0)

  // Stats
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['stats'],
    queryFn: api.getStats,
    staleTime: 5 * 60 * 1000,
    refetchInterval: 5 * 60 * 1000,
  })

  // Today's notifications
  const { data: todayData, isLoading: todayLoading } = useQuery({
    queryKey: ['today'],
    queryFn: api.getTodayNotifications,
    staleTime: 60 * 1000,
    refetchInterval: 2 * 60 * 1000,
    select: (d) => d.data,
  })

  // Latest notifications (for floating widgets)
  const { data: latestData } = useQuery({
    queryKey: ['latest'],
    queryFn: api.getLatestNotifications,
    staleTime: 15 * 1000,
    refetchInterval: 60 * 1000,
    select: (d) => d.data,
  })

  // Deadlines
  const { data: deadlinesData, isLoading: deadlinesLoading } = useQuery({
    queryKey: ['deadlines'],
    queryFn: api.getDeadlines,
    staleTime: 60 * 60 * 1000,
    refetchInterval: 60 * 60 * 1000,
    select: (d) => d.deadlines,
  })

  // Infinite notifications
  const {
    data: notificationsData,
    isLoading: notificationsLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useInfiniteQuery({
    queryKey: ['notifications', search, dateFrom, dateTo, activeFilter],
    queryFn: ({ pageParam = 1 }) =>
      api.getNotifications({
        search: search || undefined,
        date_from: dateFrom || undefined,
        date_to: dateTo || undefined,
        change_type: activeFilter !== 'ALL' ? activeFilter : undefined,
        page: pageParam as number,
        per_page: 20,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const totalPages = Math.ceil(lastPage.total / lastPage.per_page)
      return lastPage.page < totalPages ? lastPage.page + 1 : undefined
    },
    staleTime: 30 * 1000,
  })

  // Refresh mutation – mock generator is disabled; shows informational message
  const refreshMutation = useMutation({
    mutationFn: api.refresh,
    onSuccess: (data) => {
      // Invalidate caches in case a future real scraper populates data
      queryClient.invalidateQueries({ queryKey: ['notifications'] })
      queryClient.invalidateQueries({ queryKey: ['stats'] })
      queryClient.invalidateQueries({ queryKey: ['today'] })
      queryClient.invalidateQueries({ queryKey: ['latest'] })
      queryClient.invalidateQueries({ queryKey: ['deadlines'] })
      // Show the server-returned message (informs user no mock data is added)
      if (data.new_entries > 0) {
        toast.success(`${data.new_entries} new notification(s) added`)
      } else {
        toast.info(data.message || 'No new notifications. Upload a PDF for updates.')
      }
    },
    onError: () => toast.error('Refresh failed. Is the backend running?'),
  })

  // Toast for new latest notifications
  useEffect(() => {
    if (!latestData) return
    const count = latestData.length
    if (prevLatestCount.current > 0 && count > prevLatestCount.current) {
      const diff = count - prevLatestCount.current
      toast.info(`${diff} new notification${diff !== 1 ? 's' : ''} received`)
    }
    prevLatestCount.current = count
  }, [latestData])

  // Toast for urgent deadlines after data loads
  useEffect(() => {
    if (!deadlinesData) return
    const urgent = deadlinesData.filter((d) => d.urgency === 'high')
    if (urgent.length > 0) {
      urgent.slice(0, 2).forEach((d) => {
        toast.warning(
          `⚠️ ${d.days_remaining}d deadline: ${d.drug_name} price change`,
          { duration: 6000 }
        )
      })
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [!!deadlinesData])

  const isEmpty = stats?.total_notifications === 0

  return (
    <div className="min-h-screen bg-white">
      <TopBar
        search={search}
        onSearchChange={setSearch}
        dateFrom={dateFrom}
        dateTo={dateTo}
        onDateFromChange={setDateFrom}
        onDateToChange={setDateTo}
        onRefresh={() => refreshMutation.mutate()}
        isRefreshing={refreshMutation.isPending}
        onUploadOpen={() => setUploadOpen(true)}
        dataSource={stats?.data_source}
      />

      {/* Empty state */}
      {!statsLoading && isEmpty ? (
        <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 px-4">
          <div className="w-20 h-20 rounded-3xl bg-[#1E3A8A]/10 flex items-center justify-center">
            <span className="text-4xl">📋</span>
          </div>
          <div className="text-center">
            <h2 className="text-xl font-bold text-[#1E3A8A] mb-2">
              No NPPA Notifications Available
            </h2>
            <p className="text-sm text-slate-500 max-w-sm">
              Upload a Gazette PDF to populate the Watchover dashboard with real-time ceiling price data.
            </p>
          </div>
          <button
            onClick={() => setUploadOpen(true)}
            className="flex items-center gap-2 px-6 py-3 bg-[#1E3A8A] text-white font-semibold rounded-xl hover:bg-[#1E40AF] transition shadow-md"
          >
            <Upload size={16} />
            Upload Gazette PDF
          </button>
        </div>
      ) : (
        <>
          {/* Today widget */}
          <TodayWidget
            data={todayData}
            isLoading={todayLoading}
            onSelect={setSelectedId}
          />

          {/* Deadline tracker */}
          <DeadlineTracker
            deadlines={deadlinesData}
            isLoading={deadlinesLoading}
            onSelect={setSelectedId}
          />

          {/* Stats bar */}
          <StatsBar stats={stats} isLoading={statsLoading} />

          {/* Filter chips */}
          <FilterChips active={activeFilter} onChange={setActiveFilter} />

          {/* Floating widgets */}
          <FloatingWidgets
            latestData={latestData}
            onSelect={setSelectedId}
          />

          {/* Main notification grid */}
          <NotificationGrid
            pages={notificationsData?.pages}
            isLoading={notificationsLoading}
            isFetchingNextPage={isFetchingNextPage}
            hasNextPage={hasNextPage}
            fetchNextPage={fetchNextPage}
            onSelect={setSelectedId}
          />
        </>
      )}

      {/* Detail sheet */}
      {selectedId && (
        <DetailSheet
          notificationId={selectedId}
          onClose={() => setSelectedId(null)}
        />
      )}

      {/* Upload modal */}
      <UploadPDFModal isOpen={uploadOpen} onClose={() => setUploadOpen(false)} />
    </div>
  )
}
