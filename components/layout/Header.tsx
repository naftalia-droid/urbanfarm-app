'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { roleLabel, pageByPath } from '@/config/roles'
import { useApp } from '@/context/AppContext'

export default function Header() {
  const { currentUser } = useApp()
  const pathname = usePathname()

  if (!currentUser) return null

  const page = pageByPath(pathname)
  const pageLabel = page?.label ?? 'Dashboard'
  const PageIcon = page?.icon

  return (
    <header className="flex items-center justify-between border-b border-line bg-surface px-8 py-4">
      <div>
        <p className="text-xs text-ink-secondary">
          Dashboard <span className="mx-1">›</span> {pageLabel}
        </p>
        <div className="mt-1 flex items-center gap-2">
          {PageIcon && (
            <PageIcon size={20} className="text-brand" strokeWidth={2} />
          )}
          <h1 className="text-lg font-semibold text-ink">{pageLabel}</h1>
        </div>
      </div>

      <Link
        href="/profil"
        className="flex items-center gap-2.5 rounded-full border border-line bg-white px-3 py-1.5 shadow-sm hover:bg-surface-subtle transition-colors"
      >
        <div className="text-right">
          <p className="text-sm font-semibold leading-tight text-ink">
            {currentUser.name}
          </p>
          <p className="text-xs leading-tight text-ink-secondary">
            {roleLabel(currentUser.role)}
          </p>
        </div>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
          {currentUser.name.charAt(0).toUpperCase()}
        </div>
      </Link>
    </header>
  )
}
