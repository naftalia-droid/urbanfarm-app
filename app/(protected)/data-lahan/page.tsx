'use client'

import { useApp } from '../../../context/AppContext'
import LandInputPage from '../../../components/pages/LandInputPage'
import AccessRestricted from '../../../components/layout/AccessRestricted'

export default function DataLahanRoute() {
  const { currentUser, lands, addLand } = useApp()
  if (!currentUser) return null

  const role = currentUser.role
  const allowed = role === 'OPERASIONAL' || role === 'SUPERADMIN'

  if (!allowed) return <AccessRestricted role={role} />

  return <LandInputPage lands={lands} onAddLand={addLand} />
}
