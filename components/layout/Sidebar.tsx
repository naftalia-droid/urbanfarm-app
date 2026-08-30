'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CircleCheck, LogOut } from 'lucide-react'
import { sidebarPages, roleLabel } from '../../config/roles'
import { useApp } from '../../context/AppContext'

export default function Sidebar() {
  const { currentUser, logout } = useApp()
  const pathname = usePathname()

  if (!currentUser) return null

  const role = currentUser.role
  const pages = sidebarPages(role)
  const roleConfig = { label: roleLabel(role) }

  return (
    <aside className="sticky top-0 self-start relative flex h-screen w-64 shrink-0 flex-col overflow-hidden text-white bg-gradient-to-br from-emerald-800 via-emerald-950 to-slate-950">
      {/* Glow blobs dekoratif */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 -right-16 w-64 h-64 rounded-full bg-emerald-300/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-teal-400/10 blur-3xl" />

      {/* Dot grid pattern halus */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      <div className="relative flex items-center gap-3 px-5 py-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white font-bold">
          UF
        </div>
        <div>
          <p className="text-sm font-semibold leading-tight text-white">
            UrbanFarm
          </p>
          <p className="text-[11px] tracking-wide text-emerald-200/70">
            COMMAND CENTER
          </p>
        </div>
      </div>

      <div className="relative mx-5 mb-2 flex items-center gap-2">
        <CircleCheck size={16} className="text-emerald-300" />
        <p className="text-sm font-semibold text-emerald-300">
          {roleConfig.label}
        </p>
      </div>

      <nav className="relative flex-1 overflow-y-auto px-3 py-2">
        <p className="px-3 pb-2 pt-4 text-[11px] font-semibold uppercase tracking-wide text-emerald-200/50">
          Menu
        </p>

        <ul className="flex flex-col gap-1">
          {pages.map((page) => {
            const isActive = pathname === page.path
            const Icon = page.icon
            return (
              <li key={page.id}>
                <Link
                  href={page.path}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-emerald-100/80 hover:bg-white/5'
                  }`}
                >
                  <Icon size={18} strokeWidth={2} />
                  <span>{page.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="relative px-3 pb-5">
        <Link
          href="/profil"
          className="mb-2 flex items-center gap-2.5 rounded-lg bg-white/5 ring-1 ring-white/10 backdrop-blur-sm px-3 py-2.5 hover:bg-white/10 transition-colors"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
            {currentUser.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-white">
              {currentUser.name}
            </p>
            <p className="truncate text-xs text-emerald-200/60">
              {roleConfig.label.split('(')[0].trim()}
            </p>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => {
            logout()
            // redirect dilakukan oleh auth guard di protected layout
          }}
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-danger-soft hover:text-danger-strong"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </aside>
  )
}
