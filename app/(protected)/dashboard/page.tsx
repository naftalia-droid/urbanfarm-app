'use client'

import Link from 'next/link'
import { sidebarPages } from '../../../config/roles'
import { useApp } from '../../../context/AppContext'

export default function DashboardPage() {
  const { currentUser } = useApp()
  if (!currentUser) return null

  const role = currentUser.role
  // Semua halaman yang bisa diakses (kecuali dashboard & profil)
  const pages = sidebarPages(role).filter((p) => p.id !== 'dashboard')

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-ink">
          Selamat datang, {currentUser.name} 👋
        </h2>
        <p className="text-sm text-ink-secondary mt-1">
          Pilih menu untuk memulai pekerjaan hari ini.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pages.map((page) => {
          const Icon = page.icon
          return (
            <Link
              key={page.id}
              href={page.path}
              className="group flex flex-col gap-3 rounded-xl border border-line bg-surface p-5 shadow-sm transition-all hover:shadow-md hover:border-brand/30 hover:-translate-y-0.5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-soft text-brand-strong group-hover:bg-brand group-hover:text-white transition-colors">
                <Icon size={20} strokeWidth={2} />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink group-hover:text-brand-strong transition-colors">
                  {page.label}
                </p>
                <p className="text-xs text-ink-muted mt-0.5">
                  Klik untuk membuka
                </p>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
