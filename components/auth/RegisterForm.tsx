'use client'

import { useState } from 'react'
import { CircleCheck, UserPlus } from 'lucide-react'
import { ROLES } from '../../config/roles'
import Field from '../ui/Field'
import { inputClass } from '../../lib/styles'
import type { RoleId, User } from '../../types'

interface RegisterFormProps {
  users: User[]
  onRegister: (user: User) => void
}

interface FormState {
  name: string
  phone: string
  email: string
  password: string
  confirm: string
  role: RoleId
  extra: string
}

const initialFormState: FormState = {
  name: '',
  phone: '',
  email: '',
  password: '',
  confirm: '',
  role: 'OPERASIONAL',
  extra: '',
}

export default function RegisterForm({ users, onRegister }: RegisterFormProps) {
  const [form, setForm] = useState<FormState>(initialFormState)
  const [error, setError] = useState('')

  const selectedRole = ROLES.find((r) => r.id === form.role)

  const updateField = <K extends keyof FormState>(
    key: K,
    value: FormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()

    if (!form.name || !form.email || !form.password) {
      setError('Lengkapi semua kolom wajib.')
      return
    }
    if (form.password !== form.confirm) {
      setError('Konfirmasi password tidak cocok.')
      return
    }
    if (users.some((u) => u.email === form.email)) {
      setError('Email sudah terdaftar. Silakan login.')
      return
    }

    const newUser: User = {
      name: form.name,
      email: form.email,
      password: form.password,
      role: form.role,
      extra: form.extra,
    }
    setError('')
    onRegister(newUser)
  }

  return (
    <form onSubmit={handleSubmit}>
      <Field label="Nama lengkap">
        <input
          className={inputClass}
          value={form.name}
          onChange={(e) => updateField('name', e.target.value)}
          placeholder="Nama lengkap Anda"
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

      <Field label="Email">
        <input
          className={inputClass}
          value={form.email}
          onChange={(e) => updateField('email', e.target.value)}
          placeholder="nama@email.com"
        />
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Password">
          <input
            type="password"
            className={inputClass}
            value={form.password}
            onChange={(e) => updateField('password', e.target.value)}
          />
        </Field>
        <Field label="Konfirmasi password">
          <input
            type="password"
            className={inputClass}
            value={form.confirm}
            onChange={(e) => updateField('confirm', e.target.value)}
          />
        </Field>
      </div>

      <span className="block text-xs font-medium text-ink-secondary mb-1.5">
        Role / afiliasi institusi
      </span>
      <div className="grid grid-cols-1 gap-1.5 mb-4">
        {ROLES.map((r) => {
          const Icon = r.icon
          const isActive = form.role === r.id
          return (
            <button
              type="button"
              key={r.id}
              onClick={() =>
                setForm((prev) => ({ ...prev, role: r.id, extra: '' }))
              }
              className={`flex items-center gap-2.5 text-sm px-3 py-2 rounded-lg border text-left ${
                isActive
                  ? 'border-brand bg-success-soft text-brand-strong font-medium'
                  : 'border-line text-ink-secondary hover:bg-surface-subtle'
              }`}
            >
              <Icon className="w-4 h-4" />
              {r.label}
              {isActive && (
                <CircleCheck className="w-3.5 h-3.5 ml-auto text-brand" />
              )}
            </button>
          )
        })}
      </div>

      {selectedRole?.extraField && (
        <Field label={selectedRole.extraField}>
          <input
            className={inputClass}
            value={form.extra}
            onChange={(e) => updateField('extra', e.target.value)}
            placeholder="Isi sesuai afiliasi kamu"
          />
        </Field>
      )}

      {error && <p className="text-xs text-danger mb-3">{error}</p>}

      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 bg-brand text-white text-sm font-medium py-2.5 rounded-lg hover:bg-brand-strong"
      >
        <UserPlus className="w-4 h-4" /> Daftar Sekarang
      </button>
    </form>
  )
}
