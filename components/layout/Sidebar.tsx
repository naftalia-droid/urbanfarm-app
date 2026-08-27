'use client'

import { useState } from 'react'
import { CircleCheck, LogOut, Settings, X } from 'lucide-react'
import { PAGES, ROLES, roleLabel } from '../../config/roles'
import Field from '../ui/Field'
import { inputClass } from '../../lib/styles'
import type { PageId, RoleId, User } from '../../types'

interface SidebarProps {
  role: RoleId
  currentPage: PageId
  onPageChange: (page: PageId) => void
  user: User
  onLogout: () => void
  onUpdateProfile: (changes: Partial<User>) => void
}

interface ProfileFormState {
  name: string
  email: string
  phone: string
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

export default function Sidebar({
  role,
  currentPage,
  onPageChange,
  user,
  onLogout,
  onUpdateProfile,
}: SidebarProps) {
  const pages = PAGES.filter((p) => p.roles.includes(role))
  const roleConfig = ROLES.find((r) => r.id === role)

  const [settingsOpen, setSettingsOpen] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState<ProfileFormState>({
    name: user.name,
    email: user.email,
    phone: user.phone ?? '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const openSettings = () => {
    setForm({
      name: user.name,
      email: user.email,
      phone: user.phone ?? '',
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    })
    setError('')
    setSuccess(false)
    setSettingsOpen(true)
  }

  const updateField = <K extends keyof ProfileFormState>(
    key: K,
    value: ProfileFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()

    if (!form.name || !form.email) {
      setError('Nama dan email wajib diisi.')
      setSuccess(false)
      return
    }

    const wantsPasswordChange =
      form.currentPassword || form.newPassword || form.confirmPassword

    const changes: Partial<User> = {
      name: form.name,
      email: form.email,
      phone: form.phone,
    }

    if (wantsPasswordChange) {
      if (form.currentPassword !== user.password) {
        setError('Password saat ini salah.')
        setSuccess(false)
        return
      }
      if (!form.newPassword) {
        setError('Password baru wajib diisi.')
        setSuccess(false)
        return
      }
      if (form.newPassword !== form.confirmPassword) {
        setError('Konfirmasi password baru tidak cocok.')
        setSuccess(false)
        return
      }
      changes.password = form.newPassword
    }

    setError('')
    onUpdateProfile(changes)
    setSuccess(true)
    setForm((prev) => ({
      ...prev,
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    }))
  }

  return (
    <>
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
            {roleLabel(role)}
          </p>
        </div>

        <nav className="relative flex-1 overflow-y-auto px-3 py-2">
          <p className="px-3 pb-2 pt-4 text-[11px] font-semibold uppercase tracking-wide text-emerald-200/50">
            Menu — {roleConfig?.label}
          </p>

          <ul className="flex flex-col gap-1">
            {pages.map((page) => {
              const isActive = currentPage === page.id
              const Icon = page.icon
              return (
                <li key={page.id}>
                  <button
                    type="button"
                    onClick={() => onPageChange(page.id)}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-white/10 text-white'
                        : 'text-emerald-100/80 hover:bg-white/5'
                    }`}
                  >
                    <Icon size={18} strokeWidth={2} />
                    <span>{page.label}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="relative px-3 pb-5">
          <div className="mb-2 flex items-center gap-2.5 rounded-lg bg-white/5 ring-1 ring-white/10 backdrop-blur-sm px-3 py-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">
                {user.name}
              </p>
              <p className="truncate text-xs text-emerald-200/60">
                {roleConfig?.label.split('(')[0].trim()}
              </p>
            </div>
            <button
              type="button"
              onClick={openSettings}
              className="shrink-0 rounded-md p-1 text-emerald-200/60 hover:bg-white/10 hover:text-white"
            >
              <Settings size={16} />
            </button>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-danger-soft hover:text-danger-strong"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>

      {settingsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="flex max-h-[85vh] w-full max-w-md flex-col rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <h2 className="text-lg font-semibold text-ink">
                Pengaturan Profil
              </h2>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="rounded-md p-1 text-ink-muted hover:bg-surface-subtle hover:text-ink"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="overflow-y-auto px-6 py-5">
              <Field label="Nama lengkap">
                <input
                  className={inputClass}
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="Nama lengkap"
                />
              </Field>

              <Field label="Email">
                <input
                  className={inputClass}
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="nama@email.com"
                />
              </Field>

              <Field label="Nomor HP">
                <input
                  className={inputClass}
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="0812xxxx"
                />
              </Field>

              <div className="my-4 border-t border-line-subtle pt-4">
                <p className="mb-3 text-xs font-medium text-ink-secondary">
                  Ganti password (opsional)
                </p>

                <Field label="Password saat ini">
                  <input
                    type="password"
                    className={inputClass}
                    value={form.currentPassword}
                    onChange={(e) =>
                      updateField('currentPassword', e.target.value)
                    }
                    placeholder="••••••••"
                  />
                </Field>

                <Field label="Password baru">
                  <input
                    type="password"
                    className={inputClass}
                    value={form.newPassword}
                    onChange={(e) => updateField('newPassword', e.target.value)}
                    placeholder="••••••••"
                  />
                </Field>

                <Field label="Konfirmasi password baru">
                  <input
                    type="password"
                    className={inputClass}
                    value={form.confirmPassword}
                    onChange={(e) =>
                      updateField('confirmPassword', e.target.value)
                    }
                    placeholder="••••••••"
                  />
                </Field>
              </div>

              {error && <p className="mb-3 text-xs text-danger">{error}</p>}
              {success && !error && (
                <p className="mb-3 text-xs text-brand">
                  Perubahan berhasil disimpan.
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-brand text-white text-sm font-medium py-2.5 rounded-lg hover:bg-brand-strong"
              >
                Simpan Perubahan
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
