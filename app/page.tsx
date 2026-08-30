'use client'

import { useState } from 'react'
import { PAGES, firstAllowedPage } from '../config/roles'
import {
  mockUsers,
  mockLands,
  mockBatches,
  mockActivities,
} from '../data/mockData'
import Header from '../components/layout/Header'
import Sidebar from '../components/layout/Sidebar'
import AccessRestricted from '../components/layout/AccessRestricted'
import AuthScreen from '../components/auth/AuthScreen'
import LandInputPage from '../components/pages/LandInputPage'
import PlanningPage from '../components/pages/PlanningPage'
import ApprovalPage from '../components/pages/ApprovalPage'
import ActivityPage from '../components/pages/ActivityPage'
import HarvestPage from '../components/pages/HarvestPage'
import SortingPackagingPage from '../components/pages/SortingPackagingPage'
import FinancePage from '../components/pages/FinancePage'
import type { Activity, Batch, Land, PageId, RoleId, User } from '../types'

export default function UrbanFarmApp() {
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [currentUser, setCurrentUser] = useState<User | null>(null)

  const [role, setRole] = useState<RoleId>('OPERASIONAL')
  const [currentPage, setCurrentPage] = useState<PageId>('land-input')

  const [lands, setLands] = useState<Land[]>(mockLands)
  const [batches, setBatches] = useState<Batch[]>(mockBatches)
  const [activities, setActivities] = useState<Activity[]>(mockActivities)

  const handleAuthSuccess = (user: User) => {
    setCurrentUser(user)
    setRole(user.role)
    setCurrentPage(firstAllowedPage(user.role)?.id ?? 'land-input')
  }

  const handleRegister = (user: User) => {
    setUsers((prev) => [...prev, user])
    handleAuthSuccess(user)
  }

  const handleLogout = () => {
    setCurrentUser(null)
  }

  const handleUpdateProfile = (changes: Partial<User>) => {
    if (!currentUser) return
    const updatedUser = { ...currentUser, ...changes }
    setCurrentUser(updatedUser)
    setUsers((prev) =>
      prev.map((u) => (u.email === currentUser.email ? updatedUser : u)),
    )
  }

  const updateBatch = (id: string, changes: Partial<Batch>) => {
    setBatches((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...changes } : b)),
    )
  }

  if (!currentUser) {
    return (
      <AuthScreen
        users={users}
        onLoginSuccess={handleAuthSuccess}
        onRegister={handleRegister}
      />
    )
  }

  const activePage = PAGES.find((p) => p.id === currentPage)
  const isAllowed = activePage?.roles.includes(role) ?? false

  return (
    <div className="min-h-screen bg-page flex">
      <Sidebar
        role={role}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        user={currentUser}
        onLogout={handleLogout}
        onUpdateProfile={handleUpdateProfile}
      />
      <div className="flex flex-1 flex-col min-h-0 min-w-0">
        {activePage && <Header user={currentUser} page={activePage} />}
        <main className="flex-1 overflow-y-auto overflow-x-auto p-6">
          <div className="max-w-5xl mx-auto">
            {!isAllowed && <AccessRestricted role={role} />}

            {isAllowed && currentPage === 'land-input' && (
              <LandInputPage
                lands={lands}
                onAddLand={(land) => setLands((prev) => [land, ...prev])}
              />
            )}
            {isAllowed && currentPage === 'planning' && (
              <PlanningPage
                lands={lands}
                batches={batches}
                onAddBatch={(batch) => setBatches((prev) => [batch, ...prev])}
              />
            )}
            {isAllowed && currentPage === 'approval' && (
              <ApprovalPage batches={batches} onUpdateBatch={updateBatch} />
            )}
            {isAllowed && currentPage === 'activity' && (
              <ActivityPage
                batches={batches}
                activities={activities}
                onAddActivity={(activity) =>
                  setActivities((prev) => [activity, ...prev])
                }
                onUpdateBatch={updateBatch}
              />
            )}
            {isAllowed && currentPage === 'harvest' && (
              <HarvestPage
                role={role}
                batches={batches}
                onUpdateBatch={updateBatch}
              />
            )}
            {isAllowed && currentPage === 'sorting-packaging' && (
              <SortingPackagingPage batches={batches} />
            )}
            {isAllowed && currentPage === 'finance' && (
              <FinancePage
                role={role}
                batches={batches}
                onUpdateBatch={updateBatch}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
