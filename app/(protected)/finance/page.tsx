'use client'

import { useApp } from '../../../context/AppContext'
import FinancePage from '../../../components/pages/FinancePage'
import AccessRestricted from '../../../components/layout/AccessRestricted'

export default function FinanceRoute() {
  const { currentUser, batches, updateBatch } = useApp()
  if (!currentUser) return null

  const role = currentUser.role
  const allowed =
    role === 'PERENCANA' ||
    role === 'MANAJER' ||
    role === 'PENGAWAS' ||
    role === 'SUPERADMIN'

  if (!allowed) return <AccessRestricted role={role} />

  return (
    <FinancePage role={role} batches={batches} onUpdateBatch={updateBatch} />
  )
}
