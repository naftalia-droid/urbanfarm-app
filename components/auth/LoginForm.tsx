'use client'

import { useState } from 'react'
import { Mail, Lock, LogIn, Zap } from 'lucide-react'
import { ROLES } from '../../config/roles'
import Field from '../ui/Field'
import { inputClass } from '../../lib/styles'
import type { RoleId, User } from '../../types'

interface LoginFormProps {
  users: User[]
  onLoginSuccess: (user: User) => void
}

export default function LoginForm({ users, onLoginSuccess }: LoginFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const matchedUser = users.find(
      (u) => u.email === email && u.password === password,
    )
    if (!matchedUser) {
      setError(
        'Email atau password salah. Coba salah satu demo login di bawah.',
      )
      return
    }
    setError('')
    onLoginSuccess(matchedUser)
  }

  const quickLogin = (role: RoleId) => {
    const demoUser = users.find((u) => u.role === role)
    if (demoUser) onLoginSuccess(demoUser)
  }

  return (
    <form onSubmit={handleSubmit}>
      <Field label="Email">
        <div className="relative">
          <Mail className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            className={`${inputClass} pl-9`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@email.com"
          />
        </div>
      </Field>

      <Field label="Password">
        <div className="relative">
          <Lock className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="password"
            className={`${inputClass} pl-9`}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </div>
      </Field>

      <div className="flex items-center justify-between mb-5 text-sm">
        <label className="flex items-center gap-2 text-ink-secondary">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          Remember me
        </label>
        <button type="button" className="text-brand-strong font-medium">
          Lupa password?
        </button>
      </div>

      {error && <p className="text-xs text-danger mb-3">{error}</p>}

      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 bg-brand text-white text-sm font-medium py-2.5 rounded-lg hover:bg-brand-strong mb-5"
      >
        <LogIn className="w-4 h-4" /> Log in
      </button>

      <div className="border-t border-line-subtle pt-4">
        <p className="text-[11px] uppercase tracking-wide text-ink-muted mb-2.5 flex items-center gap-1.5">
          <Zap className="w-3 h-3" /> Akses cepat — demo login per role
        </p>
        <div className="grid grid-cols-1 gap-1.5">
          {ROLES.map((r) => {
            const Icon = r.icon
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => quickLogin(r.id)}
                className="flex items-center gap-2.5 text-sm text-ink-secondary border border-line rounded-lg px-3 py-2 hover:bg-surface-subtle text-left"
              >
                <Icon className="w-4 h-4 text-brand" />
                {r.label}
              </button>
            )
          })}
        </div>
      </div>
    </form>
  )
}