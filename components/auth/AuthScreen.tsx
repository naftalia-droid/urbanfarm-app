'use client'

import { useState } from 'react'
import { Sprout } from 'lucide-react'
import { ROLES } from '../../config/roles'
import LoginForm from './LoginForm'
import RegisterForm from './RegisterForm'
import type { User } from '../../types'

type AuthMode = 'login' | 'register'

interface AuthScreenProps {
  users: User[]
  onLoginSuccess: (user: User) => void
  onRegister: (user: User) => void
}

// Warna aksen per kartu role, dipetakan berdasarkan urutan di ROLES.
// Tinggal tambah/kurangi/ubah urutan sesuai kebutuhan kamu.
const ROLE_ACCENTS = [
  'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/20',
  'bg-sky-500/15 text-sky-300 ring-1 ring-sky-400/20',
  'bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/20',
  'bg-lime-500/15 text-lime-300 ring-1 ring-lime-400/20',
  'bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-400/20',
]

export default function AuthScreen({
  users,
  onLoginSuccess,
  onRegister,
}: AuthScreenProps) {
  const [mode, setMode] = useState<AuthMode>('login')

  return (
    <div className="min-h-screen flex">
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
          <p className="text-sm text-emerald-100/70 mb-8 max-w-sm">
            Kelola operasional pertanian presisi, pemantauan sensor harian,
            manajemen logbook, dan monitoring dalam satu portal cerdas.
          </p>

          <div className="grid grid-cols-2 gap-3">
            {ROLES.map((r, i) => {
              const Icon = r.icon
              const accent = ROLE_ACCENTS[i % ROLE_ACCENTS.length]
              return (
                <div
                  key={r.id}
                  className="flex flex-col items-start gap-2 rounded-lg bg-white/5 ring-1 ring-white/10 backdrop-blur-sm px-4 py-3 text-left"
                >
                  <span
                    className={`w-8 h-8 rounded-md flex items-center justify-center ${accent}`}
                  >
                    <Icon size={16} />
                  </span>
                  <span className="text-xs font-medium text-white/90">
                    {r.label.split('(')[0].trim()}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        <p className="relative text-[11px] text-emerald-200/60">
          © 2026 UrbanFarm · Sistem Pertanian Terpadu
        </p>
      </div>

      <div className="flex-1 flex items-center justify-center bg-surface p-6">
        <div className="w-full max-w-md">
          <h2 className="text-2xl font-semibold text-ink mb-1">
            {mode === 'login' ? 'Masuk ke Portal' : 'Daftar Akun'}
          </h2>
          <p className="text-sm text-ink-secondary mb-6">
            {mode === 'login'
              ? 'Gunakan akun yang terdaftar pada sistem UrbanFarm.'
              : 'Silahkan mengisi data dengan benar agar akun anda dapat segera diverifikasi dan digunakan.'}
          </p>

          <div className="bg-surface border border-line rounded-xl shadow-sm">
            <div className="flex border-b border-line-subtle">
              <button
                onClick={() => setMode('login')}
                className={`flex-1 py-3 text-sm font-medium ${
                  mode === 'login'
                    ? 'text-brand-strong border-b-2 border-brand-strong'
                    : 'text-ink-muted'
                }`}
              >
                Masuk
              </button>
              <button
                onClick={() => setMode('register')}
                className={`flex-1 py-3 text-sm font-medium ${
                  mode === 'register'
                    ? 'text-brand-strong border-b-2 border-brand-strong'
                    : 'text-ink-muted'
                }`}
              >
                Daftar Akun Baru
              </button>
            </div>

            <div className="p-6">
              {mode === 'login' ? (
                <LoginForm users={users} onLoginSuccess={onLoginSuccess} />
              ) : (
                <RegisterForm users={users} onRegister={onRegister} />
              )}
            </div>
          </div>

          <p className="text-center text-sm text-ink-secondary mt-5">
            {mode === 'login' ? (
              <>
                Belum punya akun?{' '}
                <button
                  onClick={() => setMode('register')}
                  className="font-semibold text-brand-strong"
                >
                  DAFTAR
                </button>
              </>
            ) : (
              <>
                Sudah punya akun?{' '}
                <button
                  onClick={() => setMode('login')}
                  className="font-semibold text-brand-strong"
                >
                  MASUK
                </button>
              </>
            )}
          </p>

          <p className="text-center text-xs text-ink-muted mt-2">
            © 2026 UrbanFarm · Sistem Pertanian Terpadu
          </p>
        </div>
      </div>
    </div>
  )
}
