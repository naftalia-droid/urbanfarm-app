'use client'

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'
import type { Activity, Batch, Land, User } from '../types'
import { seedUsers } from '../data/seedUsers'
import {
  mockLands,
  mockBatches,
  mockActivities,
} from '../data/mockData'

// ============================================================
// Context shape
// ============================================================

interface AppContextValue {
  // Auth
  currentUser: User | null
  login: (email: string, password: string) => User | null
  logout: () => void
  updateProfile: (changes: Partial<User>) => void

  // Data — lands
  lands: Land[]
  addLand: (land: Land) => void

  // Data — batches
  batches: Batch[]
  addBatch: (batch: Batch) => void
  updateBatch: (id: string, changes: Partial<Batch>) => void

  // Data — activities
  activities: Activity[]
  addActivity: (activity: Activity) => void
}

const AppContext = createContext<AppContextValue | null>(null)

// ============================================================
// Provider
// ============================================================

export function AppProvider({ children }: { children: React.ReactNode }) {
  // --- Auth --------------------------------------------------
  const [users] = useState<User[]>(seedUsers)
  const [currentUser, setCurrentUser] = useState<User | null>(null)

  const login = useCallback(
    (email: string, password: string): User | null => {
      const matched = users.find(
        (u) => u.email === email && u.password === password,
      )
      if (matched) {
        setCurrentUser(matched)
        return matched
      }
      return null
    },
    [users],
  )

  const logout = useCallback(() => setCurrentUser(null), [])

  const updateProfile = useCallback(
    (changes: Partial<User>) => {
      setCurrentUser((prev) => {
        if (!prev) return prev
        return { ...prev, ...changes }
      })
    },
    [],
  )

  // --- Lands -------------------------------------------------
  const [lands, setLands] = useState<Land[]>(mockLands)
  const addLand = useCallback(
    (land: Land) => setLands((prev) => [land, ...prev]),
    [],
  )

  // --- Batches -----------------------------------------------
  const [batches, setBatches] = useState<Batch[]>(mockBatches)
  const addBatch = useCallback(
    (batch: Batch) => setBatches((prev) => [batch, ...prev]),
    [],
  )
  const updateBatch = useCallback(
    (id: string, changes: Partial<Batch>) =>
      setBatches((prev) =>
        prev.map((b) => (b.id === id ? { ...b, ...changes } : b)),
      ),
    [],
  )

  // --- Activities --------------------------------------------
  const [activities, setActivities] = useState<Activity[]>(mockActivities)
  const addActivity = useCallback(
    (activity: Activity) => setActivities((prev) => [activity, ...prev]),
    [],
  )

  // --- Memoised value ----------------------------------------
  const value = useMemo<AppContextValue>(
    () => ({
      currentUser,
      login,
      logout,
      updateProfile,
      lands,
      addLand,
      batches,
      addBatch,
      updateBatch,
      activities,
      addActivity,
    }),
    [
      currentUser,
      login,
      logout,
      updateProfile,
      lands,
      addLand,
      batches,
      addBatch,
      updateBatch,
      activities,
      addActivity,
    ],
  )

  return <AppContext value={value}>{children}</AppContext>
}

// ============================================================
// Hook
// ============================================================

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) {
    throw new Error('useApp must be used within <AppProvider>')
  }
  return ctx
}
