'use client'

import { useApp } from '../../../context/AppContext'
import HarvestPage from '../../../components/pages/HarvestPage'
import AccessRestricted from '../../../components/layout/AccessRestricted'

export default function PanenRoute() {
  const { currentUser, batches, updateBatch } = useApp()
  if (!currentUser) return null

  const role = currentUser.role
  const allowed =
    role === 'OPERASIONAL' || role === 'MITRA' || role === 'SUPERADMIN'

  if (!allowed) return <AccessRestricted role={role} />

  return <HarvestPage role={role} batches={batches} onUpdateBatch={updateBatch} />
}
