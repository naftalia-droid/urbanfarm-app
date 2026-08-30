'use client'

import { useApp } from '../../../context/AppContext'
import ApprovalPage from '../../../components/pages/ApprovalPage'
import AccessRestricted from '../../../components/layout/AccessRestricted'

export default function ApprovalRoute() {
  const { currentUser, batches, updateBatch } = useApp()
  if (!currentUser) return null

  const role = currentUser.role
  const allowed = role === 'MANAJER' || role === 'SUPERADMIN'

  if (!allowed) return <AccessRestricted role={role} />

  return <ApprovalPage batches={batches} onUpdateBatch={updateBatch} />
}
