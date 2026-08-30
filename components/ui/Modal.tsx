import type { ReactNode } from 'react'
import { X } from 'lucide-react'

interface ModalProps {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
  // Opsional: lebar modal, default 'max-w-md'. Pakai 'max-w-lg' / 'max-w-xl'
  // untuk form yang lebih lebar (mis. banyak kolom berdampingan).
  maxWidthClass?: string
}

export default function Modal({
  open,
  title,
  onClose,
  children,
  maxWidthClass = 'max-w-md',
}: ModalProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-surface-inverse/40 p-4">
      <div
        className={`flex max-h-[85vh] w-full ${maxWidthClass} flex-col rounded-xl bg-white shadow-xl`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-line-subtle shrink-0">
          <h3 className="text-sm font-medium text-ink">{title}</h3>
          <button
            onClick={onClose}
            aria-label="Tutup"
            className="text-ink-muted hover:text-ink-secondary"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  )
}
