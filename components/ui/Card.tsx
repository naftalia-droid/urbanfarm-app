import type { ReactNode } from 'react'

interface CardProps {
  title?: string
  subtitle?: string
  action?: ReactNode
  children: ReactNode
  className?: string
}

export default function Card({
  title,
  subtitle,
  action,
  children,
  className = '',
}: CardProps) {
  const hasHeader = Boolean(title || action)

  return (
    <div
      className={`bg-surface rounded-xl border border-line shadow-sm ${className}`}
    >
      {hasHeader && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-line-subtle">
          <div>
            {title && (
              <h3 className="text-sm font-semibold text-ink">{title}</h3>
            )}
            {subtitle && (
              <p className="text-xs text-ink-secondary mt-0.5">{subtitle}</p>
            )}
          </div>
          {action}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  )
}