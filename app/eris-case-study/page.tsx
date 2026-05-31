'use client'

import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { HeroSection } from '@/components/eris-case-study/hero-section'
import { ChallengeSection } from '@/components/eris-case-study/challenge-section'
import { RawDataCards } from '@/components/eris-case-study/raw-data-cards'
import { AuditJourneySection } from '@/components/eris-case-study/audit-journey-section'
import { FindingsSection } from '@/components/eris-case-study/findings-section'
import { DeliverableCards } from '@/components/eris-case-study/deliverable-cards'
import { TestimonialSection } from '@/components/eris-case-study/testimonial-section'
import { CtaSection } from '@/components/eris-case-study/cta-section'
import { CaseStudyNav } from '@/components/eris-case-study/case-study-nav'
import type { AuditData } from '@/components/eris-case-study/types'

function PageSkeleton() {
  return (
    <div className="min-h-screen bg-white animate-pulse">
      <div className="h-16 bg-slate-100 border-b border-slate-200" />
      <div className="max-w-[1280px] mx-auto px-6 py-16 space-y-12">
        <div className="space-y-4">
          <div className="h-10 bg-slate-100 rounded-xl w-2/3" />
          <div className="h-6 bg-slate-100 rounded-xl w-1/2" />
          <div className="h-4 bg-slate-100 rounded-xl w-full" />
          <div className="h-4 bg-slate-100 rounded-xl w-3/4" />
        </div>
        <div className="grid grid-cols-3 gap-6">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-48 bg-slate-100 rounded-2xl" />
          ))}
        </div>
        <div className="h-64 bg-slate-100 rounded-2xl" />
        <div className="grid grid-cols-5 gap-4">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 bg-slate-100 rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  )
}

function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center space-y-4 max-w-md px-6">
        <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center mx-auto">
          <span className="text-3xl">⚠️</span>
        </div>
        <h2 className="text-xl font-bold text-[#1E3A8A]">Unable to Load Audit Data</h2>
        <p className="text-sm text-slate-500">
          Could not fetch the sample audit data. Please ensure the backend is running at{' '}
          <code className="text-xs bg-slate-100 px-1 rounded">foundin-backend-1772.onrender.com</code>.
        </p>
        <button
          onClick={onRetry}
          className="px-6 py-3 bg-[#1E3A8A] text-white font-semibold rounded-xl hover:bg-[#1E40AF] transition shadow-md"
        >
          Retry
        </button>
      </div>
    </div>
  )
}

export default function ErisCaseStudyPage() {
  const { data, isLoading, isError, refetch } = useQuery<AuditData>({
    queryKey: ['sampleAudit'],
    queryFn: () => fetch('/api/sample-audit/').then((res) => {
      if (!res.ok) throw new Error('Failed to fetch audit data')
      return res.json()
    }),
    staleTime: Infinity,
    retry: 2,
  })

  if (isLoading) return <PageSkeleton />
  if (isError || !data) return <ErrorState onRetry={() => refetch()} />

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky nav */}
      <CaseStudyNav />

      {/* Page sections */}
      <main>
        <HeroSection summary={data.summary} />
        <ChallengeSection />
        <RawDataCards />
        <AuditJourneySection products={data.products} />
        <FindingsSection summary={data.summary} products={data.products} />
        <DeliverableCards />
        <TestimonialSection />
        <CtaSection />
      </main>

      {/* Footer note */}
      <footer className="border-t border-slate-100 py-6">
        <div className="max-w-[1280px] mx-auto px-6">
          <p className="text-xs text-slate-400 text-center">
            This case study is based on a real audit performed by Foundin. Company name and details
            may be anonymized for confidentiality.
          </p>
        </div>
      </footer>
    </div>
  )
}
