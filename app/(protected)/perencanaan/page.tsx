'use client'

import { useApp } from '../../../context/AppContext'
import PlanningPage from '../../../components/pages/PlanningPage'
import AccessRestricted from '../../../components/layout/AccessRestricted'

export default function PerencanaanRoute() {
  const { currentUser, lands, batches, addBatch } = useApp()
  if (!currentUser) return null

  const role = currentUser.role
  const allowed = role === 'PERENCANA' || role === 'SUPERADMIN'

  if (!allowed) return <AccessRestricted role={role} />

  return <PlanningPage lands={lands} batches={batches} onAddBatch={addBatch} />
}
