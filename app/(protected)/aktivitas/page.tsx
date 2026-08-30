'use client'

import { useApp } from '../../../context/AppContext'
import ActivityPage from '../../../components/pages/ActivityPage'
import AccessRestricted from '../../../components/layout/AccessRestricted'

export default function AktivitasRoute() {
  const { currentUser, batches, activities, addActivity, updateBatch } = useApp()
  if (!currentUser) return null

  const role = currentUser.role
  const allowed = role === 'OPERASIONAL' || role === 'SUPERADMIN'

  if (!allowed) return <AccessRestricted role={role} />

  return (
    <ActivityPage
      batches={batches}
      activities={activities}
      onAddActivity={addActivity}
      onUpdateBatch={updateBatch}
    />
  )
}
