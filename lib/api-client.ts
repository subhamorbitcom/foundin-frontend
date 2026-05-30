export interface Notification {
  id: number
  notification_number: string
  notification_date: string
  drug_name: string
  strength: string
  dosage_form: string
  old_ceiling_price_ptr: number | null
  new_ceiling_price_ptr: number
  gst_rate: number
  change_type: 'NEW' | 'INCREASE' | 'DECREASE' | 'UNCHANGED'
  remarks: string | null
  source: string | null
  fetched_at: string | null
}

export interface NotificationListResponse {
  data: Notification[]
  total: number
  page: number
  per_page: number
}

export interface Stats {
  total_notifications: number
  this_week: number
  price_increases: number
  price_decreases: number
  last_updated: string | null
  /** Data provenance badge label returned by the backend */
  data_source: string | null
}

export interface DrugHistoryItem {
  notification_date: string
  ceiling_price_ptr: number
  change_type: string
  notification_number: string | null
}

export interface DrugHistoryResponse {
  drug: string
  history: DrugHistoryItem[]
}

export interface DeadlineItem {
  id: number
  notification_number: string
  notification_date: string
  drug_name: string
  strength: string
  dosage_form: string
  new_ceiling_price_ptr: number
  change_type: string
  deadline_date: string
  days_remaining: number
  urgency: 'high' | 'medium' | 'low'
}

export interface DeadlinesResponse {
  deadlines: DeadlineItem[]
}

export interface FilterParams {
  search?: string
  date_from?: string
  date_to?: string
  change_type?: string
  page?: number
  per_page?: number
}

export interface RefreshResponse {
  status: string
  /** Human-readable message (replaces "N new entries added" for mock-free mode) */
  message: string
  new_entries: number
}

export interface CleanseResponse {
  deleted_rows: number
  message: string
}

export interface VerifyResponse {
  total: number
  by_source: { source: string; cnt: number }[]
  recent_sample: Record<string, unknown>[]
}

export interface ReseedResponse {
  inserted: number
  message: string
}

const BASE = '/api/nppa'

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, options)
  if (!res.ok) {
    const errorText = await res.text()
    throw new Error(errorText || `HTTP ${res.status}`)
  }
  return res.json()
}

export const api = {
  getStats: () => request<Stats>(`${BASE}/stats`),

  getLatestNotifications: () =>
    request<{ data: Notification[] }>(`${BASE}/notifications/latest`),

  getTodayNotifications: () =>
    request<{ data: Notification[] }>(`${BASE}/notifications/today`),

  getNotifications: (params: FilterParams) => {
    const q = new URLSearchParams()
    if (params.search) q.set('search', params.search)
    if (params.date_from) q.set('date_from', params.date_from)
    if (params.date_to) q.set('date_to', params.date_to)
    if (params.change_type && params.change_type !== 'ALL')
      q.set('change_type', params.change_type)
    q.set('page', String(params.page ?? 1))
    q.set('per_page', String(params.per_page ?? 20))
    return request<NotificationListResponse>(`${BASE}/notifications?${q.toString()}`)
  },

  getNotificationById: (id: number) =>
    request<Notification>(`${BASE}/notifications/${id}`),

  getDrugHistory: (drug_name: string, strength: string, dosage_form: string) => {
    const q = new URLSearchParams({ drug_name, strength, dosage_form })
    return request<DrugHistoryResponse>(`${BASE}/drug-history?${q.toString()}`)
  },

  getDeadlines: () => request<DeadlinesResponse>(`${BASE}/deadlines`),

  /** Refresh – now returns an informational message (no mock data generated) */
  refresh: () =>
    request<RefreshResponse>(`${BASE}/refresh`, { method: 'POST' }),

  /** Remove all mock/simulated notifications from the database */
  cleanseMockData: () =>
    request<CleanseResponse>(`${BASE}/cleanse-mock-data`, { method: 'POST' }),

  /** Count-by-source breakdown + recent sample for post-cleanse verification */
  verifyData: () => request<VerifyResponse>(`${BASE}/verify-data`),

  /** Truncate and reseed with official-only data */
  reseed: () => request<ReseedResponse>(`${BASE}/reseed`, { method: 'POST' }),

  subscribe: (email: string) =>
    request<{ status: string; message: string }>(`${BASE}/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    }),

  uploadPdf: async (
    file: File,
    _onProgress?: (pct: number) => void
  ): Promise<{ inserted: number; skipped: number; errors: string[] }> => {
    const formData = new FormData()
    formData.append('file', file)
    return request(`${BASE}/upload-pdf`, { method: 'POST', body: formData })
  },
}
