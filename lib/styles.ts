import type { BatchStatus } from '../types'

export const statusStyles: Record<string, string> = {
  'Menunggu Review': 'bg-warning-soft text-warning border-warning-soft',
  Disetujui: 'bg-success-soft text-brand-strong border-success-soft',
  'Perlu Revisi': 'bg-danger-soft text-danger-strong border-danger-soft',
  'Siap Panen': 'bg-info-soft text-info border-info-soft',
  Dipanen: 'bg-success-soft text-brand-strong border-success-soft',
  Selesai: 'bg-surface-secondary text-ink-secondary border-line',
  Aktif: 'bg-success-soft text-brand-strong border-success-soft',
  Tertunda: 'bg-warning-soft text-warning border-warning-soft',
}

export function statusStyle(status: BatchStatus | string): string {
  return (
    statusStyles[status] ??
    'bg-surface-secondary text-ink-secondary border-line'
  )
}

export const inputClass =
  'w-full rounded-lg border border-line-strong px-3 py-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand'
