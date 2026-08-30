'use client'

import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useApp } from '../../context/AppContext'
import Sidebar from '../../components/layout/Sidebar'
import Header from '../../components/layout/Header'

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { currentUser } = useApp()
  const router = useRouter()
  const pathname = usePathname()

  // Redirect ke login jika belum autentikasi
  useEffect(() => {
    if (!currentUser) {
      router.replace('/login')
    }
  }, [currentUser, router])

  if (!currentUser) return null

  return (
    <div className="min-h-screen bg-page flex">
      <Sidebar />
      <div className="flex flex-1 flex-col min-h-0 min-w-0">
        <Header />
        <main className="flex-1 overflow-y-auto overflow-x-auto p-6">
          <div className="max-w-5xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  )
}
