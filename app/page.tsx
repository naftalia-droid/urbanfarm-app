'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useApp } from '../context/AppContext'

/** Root page: redirect ke /login atau /dashboard tergantung status auth. */
export default function RootPage() {
  const { currentUser } = useApp()
  const router = useRouter()

  useEffect(() => {
    if (currentUser) {
      router.replace('/dashboard')
    } else {
      router.replace('/login')
    }
  }, [currentUser, router])

  return null
}
