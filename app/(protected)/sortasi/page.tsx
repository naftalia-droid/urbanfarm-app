'use client'

import { useApp } from '../../../context/AppContext'
import SortingPackagingPage from '../../../components/pages/SortingPackagingPage'
import AccessRestricted from '../../../components/layout/AccessRestricted'

export default function SortasiRoute() {
  const { currentUser, batches } = useApp()
  if (!currentUser) return null

  const role = currentUser.role
  const allowed = role === 'OPERASIONAL' || role === 'SUPERADMIN'

  if (!allowed) return <AccessRestricted role={role} />

  return <SortingPackagingPage batches={batches} />
}
