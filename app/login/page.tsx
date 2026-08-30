'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Sprout, Mail, Lock, LogIn } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import Field from '../../components/ui/Field'
import { inputClass } from '../../lib/styles'

export default function LoginPage() {
  const { currentUser, login } = useApp()
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  // Kalau sudah login, langsung ke dashboard
  useEffect(() => {
    if (currentUser) router.replace('/dashboard')
  }, [currentUser, router])

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const user = login(email, password)
    if (!user) {
      setError('Email atau password salah.')
      return
    }
    setError('')
    router.push('/dashboard')
  }

  if (currentUser) return null

  return (
    <div className="min-h-screen flex">
      {/* Panel kiri — branding */}
      <div className="hidden md:flex md:w-[42%] flex-col justify-between relative overflow-hidden text-white p-10 bg-gradient-to-br from-emerald-800 via-emerald-950 to-slate-950 sticky top-0 h-screen self-start">
        {/* Glow blobs dekoratif */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="pointer-events-none absolute top-1/3 -right-16 w-64 h-64 rounded-full bg-emerald-300/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/4 w-80 h-80 rounded-full bg-teal-400/10 blur-3xl" />

        {/* Dot grid pattern halus */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />

        <div className="relative flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center">
            <Sprout className="w-5 h-5 text-emerald-900" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold">UrbanFarm</p>
            <p className="text-[11px] tracking-wide text-emerald-200/70">
              COMMAND CENTER
            </p>
          </div>
        </div>

        <div className="relative">
          <span className="inline-block text-xs font-medium bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30 px-3 py-1 rounded-full mb-4">
            🌿 Urban Farming
          </span>
          <h1 className="text-3xl font-semibold leading-tight mb-3">
            Sistem Manajemen Terpadu
          </h1>
          <p className="text-sm text-emerald-100/70 max-w-sm">
            Kelola operasional pertanian presisi, pemantauan harian, manajemen
            logbook, dan monitoring dalam satu portal cerdas.
          </p>
        </div>

        <p className="relative text-[11px] text-emerald-200/60">
          © 2026 UrbanFarm · Sistem Pertanian Terpadu
        </p>
      </div>

      {/* Panel kanan — form login */}
      <div className="flex-1 flex items-center justify-center bg-surface p-6">
        <div className="w-full max-w-md">
          {/* Mobile branding */}
          <div className="flex items-center gap-2.5 mb-8 md:hidden">
            <div className="w-9 h-9 rounded-lg bg-brand flex items-center justify-center">
              <Sprout className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-ink">UrbanFarm</p>
              <p className="text-[11px] tracking-wide text-ink-muted">
                COMMAND CENTER
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-ink mb-1">
            Masuk ke Portal
          </h2>
          <p className="text-sm text-ink-secondary mb-6">
            Gunakan akun yang terdaftar pada sistem UrbanFarm.
          </p>

          <div className="bg-surface border border-line rounded-xl shadow-sm">
            <div className="flex border-b border-line-subtle">
              <div className="flex-1 py-3 text-sm font-medium text-brand-strong border-b-2 border-brand-strong text-center">
                Masuk
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6">
              <Field label="Email">
                <div className="relative">
                  <Mail className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    className={`${inputClass} pl-9`}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@brida.com"
                    type="email"
                    autoComplete="email"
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
                    autoComplete="current-password"
                  />
                </div>
              </Field>

              {error && (
                <p className="text-xs text-danger mb-3">{error}</p>
              )}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-brand text-white text-sm font-medium py-2.5 rounded-lg hover:bg-brand-strong mt-2"
              >
                <LogIn className="w-4 h-4" /> Log in
              </button>
            </form>
          </div>

          <p className="text-center text-xs text-ink-muted mt-4">
            © 2026 UrbanFarm · Sistem Pertanian Terpadu
          </p>
        </div>
      </div>
    </div>
  )
}
