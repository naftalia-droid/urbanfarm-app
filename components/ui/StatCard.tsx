import type { LucideIcon } from 'lucide-react'

type Tone = 'brand' | 'info' | 'accent' | 'warning' | 'danger'

interface StatCardProps {
  label: string
  value: number | string
  icon: LucideIcon
  tone?: Tone
}

const TONE_STYLES: Record<Tone, { bg: string; text: string }> = {
  brand: { bg: 'bg-success-soft', text: 'text-brand' },
  info: { bg: 'bg-info-soft', text: 'text-info' },
  accent: { bg: 'bg-accent-soft', text: 'text-accent' },
  warning: { bg: 'bg-warning-soft', text: 'text-warning' },
  danger: { bg: 'bg-danger-soft', text: 'text-danger' },
}

export default function StatCard({
  label,
  value,
  icon: Icon,
  tone = 'brand',
}: StatCardProps) {
  const style = TONE_STYLES[tone]

  return (
    <div className="relative overflow-hidden rounded-xl border border-line bg-white p-5 shadow-sm">
      {/* Ikon watermark besar transparan di pojok kanan */}
      <Icon
        className={`pointer-events-none absolute -right-3 -bottom-3 h-20 w-20 opacity-10 ${style.text}`}
        strokeWidth={1.5}
      />

      <div className="relative flex items-center gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${style.bg}`}
        >
          <Icon size={18} className={style.text} strokeWidth={2} />
        </div>
        <div>
          <p className="text-sm text-ink-secondary">{label}</p>
          <p className="text-2xl font-semibold text-ink">{value}</p>
        </div>
      </div>
    </div>
  )
}
