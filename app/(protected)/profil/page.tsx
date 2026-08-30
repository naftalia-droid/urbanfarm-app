'use client'

import { useState } from 'react'
import { useApp } from '../../../context/AppContext'
import { roleLabel } from '../../../config/roles'
import Card from '../../../components/ui/Card'
import Field from '../../../components/ui/Field'
import { inputClass } from '../../../lib/styles'
import type { User } from '../../../types'

interface ProfileFormState {
  name: string
  email: string
  phone: string
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

export default function ProfilPage() {
  const { currentUser, updateProfile } = useApp()

  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState<ProfileFormState>({
    name: currentUser?.name ?? '',
    email: currentUser?.email ?? '',
    phone: currentUser?.phone ?? '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  if (!currentUser) return null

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
      if (form.currentPassword !== currentUser.password) {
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
    updateProfile(changes)
    setSuccess(true)
    setForm((prev) => ({
      ...prev,
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    }))
  }

  return (
    <div className="space-y-6">
      {/* Info user */}
      <Card title="Informasi Akun">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand text-xl font-bold text-white">
            {currentUser.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-base font-semibold text-ink">
              {currentUser.name}
            </p>
            <p className="text-sm text-ink-secondary">
              {roleLabel(currentUser.role)}
            </p>
            <p className="text-xs text-ink-muted">{currentUser.email}</p>
          </div>
        </div>
      </Card>

      {/* Form edit profil */}
      <Card title="Pengaturan Profil">
        <form onSubmit={handleSubmit} className="space-y-0">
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
      </Card>
    </div>
  )
}
