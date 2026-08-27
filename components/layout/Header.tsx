'use client'

import { roleLabel } from '@/config/roles'
import type { PageConfig, User } from '@/types'

interface HeaderProps {
  user: User
  page: PageConfig
}

export default function Header({ user, page }: HeaderProps) {
  const PageIcon = page.icon

  return (
    <header className="flex items-center justify-between border-b border-line bg-surface px-8 py-4">
      <div>
        <p className="text-xs text-ink-secondary">
          Dashboard <span className="mx-1">›</span> {page.label}
        </p>
        <div className="mt-1 flex items-center gap-2">
          <PageIcon size={20} className="text-brand" strokeWidth={2} />
          <h1 className="text-lg font-semibold text-ink">{page.label}</h1>
        </div>
      </div>

      <div className="flex items-center gap-2.5 rounded-full border border-line bg-white px-3 py-1.5 shadow-sm">
        <div className="text-right">
          <p className="text-sm font-semibold leading-tight text-ink">
            {user.name}
          </p>
          <p className="text-xs leading-tight text-ink-secondary">
            {roleLabel(user.role)}
          </p>
        </div>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
          {user.name.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  )
}
