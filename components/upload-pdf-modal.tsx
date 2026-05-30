'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDropzone } from 'react-dropzone'
import { useQueryClient } from '@tanstack/react-query'
import { X, Upload, FileText, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { api } from '@/lib/api-client'

interface UploadPDFModalProps {
  isOpen: boolean
  onClose: () => void
}

type UploadState = 'idle' | 'uploading' | 'success' | 'error'

export function UploadPDFModal({ isOpen, onClose }: UploadPDFModalProps) {
  const queryClient = useQueryClient()
  const [uploadState, setUploadState] = useState<UploadState>('idle')
  const [result, setResult] = useState<{ inserted: number; skipped: number; errors: string[] } | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setSelectedFile(acceptedFiles[0])
      setUploadState('idle')
      setResult(null)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 20 * 1024 * 1024,
  })

  const handleUpload = async () => {
    if (!selectedFile) return
    setUploadState('uploading')
    try {
      const res = await api.uploadPdf(selectedFile)
      setResult(res)
      setUploadState('success')
      queryClient.invalidateQueries({ queryKey: ['notifications'] })
      queryClient.invalidateQueries({ queryKey: ['stats'] })
      queryClient.invalidateQueries({ queryKey: ['today'] })
      queryClient.invalidateQueries({ queryKey: ['latest'] })
      queryClient.invalidateQueries({ queryKey: ['deadlines'] })
      toast.success(`PDF processed: ${res.inserted} notifications added`)
    } catch (e: any) {
      setUploadState('error')
      toast.error(`Upload failed: ${e.message}`)
    }
  }

  const handleClose = () => {
    setSelectedFile(null)
    setUploadState('idle')
    setResult(null)
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
              <div>
                <h2 className="text-[17px] font-bold text-[#1E3A8A]">Upload NPPA Gazette PDF</h2>
                <p className="text-[12px] text-slate-500 mt-0.5">
                  Automatically extract ceiling price data from official PDF
                </p>
              </div>
              <button
                onClick={handleClose}
                className="p-2 rounded-xl hover:bg-slate-100 transition text-slate-400"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-5 space-y-4">
              {/* Dropzone */}
              <div
                {...getRootProps()}
                className={`
                  border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all
                  ${isDragActive
                    ? 'border-[#1E3A8A] bg-[#1E3A8A]/5'
                    : selectedFile
                    ? 'border-green-400 bg-green-50'
                    : 'border-slate-200 hover:border-[#1E3A8A]/50 hover:bg-slate-50'
                  }
                `}
              >
                <input {...getInputProps()} />
                <div className="flex flex-col items-center gap-3">
                  {selectedFile ? (
                    <>
                      <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center">
                        <FileText size={22} className="text-green-600" />
                      </div>
                      <div>
                        <p className="text-[13px] font-bold text-[#1E3A8A]">{selectedFile.name}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {(selectedFile.size / 1024).toFixed(0)} KB
                        </p>
                      </div>
                      <p className="text-[11px] text-slate-400">Drop another file to replace</p>
                    </>
                  ) : (
                    <>
                      <div className="w-12 h-12 rounded-2xl bg-[#1E3A8A]/10 flex items-center justify-center">
                        <Upload size={22} className="text-[#1E3A8A]" />
                      </div>
                      <div>
                        <p className="text-[14px] font-semibold text-[#333]">
                          {isDragActive ? 'Drop PDF here' : 'Drag & drop a PDF file'}
                        </p>
                        <p className="text-[12px] text-slate-400 mt-0.5">
                          or click to browse · max 20 MB
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Upload result */}
              {uploadState === 'success' && result && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-green-50 border border-green-200 rounded-xl p-4 space-y-2"
                >
                  <div className="flex items-center gap-2 text-green-700">
                    <CheckCircle size={15} />
                    <p className="text-[13px] font-bold">Upload successful</p>
                  </div>
                  <div className="text-[12px] text-slate-600 space-y-0.5">
                    <p>✓ {result.inserted} notifications inserted</p>
                    {result.skipped > 0 && <p>⊘ {result.skipped} skipped (duplicates/invalid)</p>}
                    {result.errors.length > 0 && (
                      <details>
                        <summary className="cursor-pointer text-red-600">{result.errors.length} errors</summary>
                        <ul className="mt-1 space-y-0.5 pl-3">
                          {result.errors.map((e, i) => <li key={i} className="text-red-500 text-[11px]">{e}</li>)}
                        </ul>
                      </details>
                    )}
                  </div>
                </motion.div>
              )}

              {uploadState === 'error' && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-2 text-red-700">
                  <AlertCircle size={15} />
                  <p className="text-[13px] font-semibold">Upload failed. Check backend logs.</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                onClick={handleClose}
                className="px-4 py-2 text-sm text-slate-500 border border-slate-200 rounded-lg hover:bg-slate-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleUpload}
                disabled={!selectedFile || uploadState === 'uploading'}
                className="flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-[#1E3A8A] rounded-lg hover:bg-[#1E40AF] transition disabled:opacity-50 shadow-sm"
              >
                {uploadState === 'uploading' ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    Processing…
                  </>
                ) : (
                  <>
                    <Upload size={14} />
                    {uploadState === 'success' ? 'Upload Another' : 'Process PDF'}
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
