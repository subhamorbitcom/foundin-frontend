'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 bg-slate-50">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-red-100 max-w-2xl w-full">
        <h2 className="text-xl font-bold text-red-600 mb-4">Something went wrong in the UI!</h2>
        <div className="bg-red-50 p-4 rounded-xl overflow-auto mb-6">
          <p className="font-mono text-sm text-red-800 font-semibold mb-2">{error.message}</p>
          <pre className="font-mono text-[10px] text-red-600/80 whitespace-pre-wrap">{error.stack}</pre>
        </div>
        <button
          onClick={() => reset()}
          className="px-6 py-2 bg-[#1E3A8A] text-white rounded-xl text-sm font-semibold hover:bg-[#1E40AF]"
        >
          Try again
        </button>
      </div>
    </div>
  )
}
