import type { LucideIcon } from 'lucide-react'

export type RoleId =
  'OPERASIONAL' | 'PERENCANA' | 'MANAJER' | 'MITRA' | 'PENGAWAS'

export type PageId =
  'land-input' | 'planning' | 'approval' | 'activity' | 'harvest' | 'finance'

export interface RoleConfig {
  id: RoleId
  label: string
  icon: LucideIcon
  extraField: string | null
}

export interface PageConfig {
  id: PageId
  label: string
  icon: LucideIcon
  roles: RoleId[]
}

export interface User {
  name: string
  email: string
  password: string
  role: RoleId
  extra: string
}

export interface Land {
  id: string
  name: string
  area: number
  commodity: string
  sarana: string
  synced: boolean
}

export type BatchStatus =
  | 'Menunggu Review'
  | 'Disetujui'
  | 'Perlu Revisi'
  | 'Siap Panen'
  | 'Dipanen'
  | 'Selesai'

export type ActivityStage = 'Tanam' | 'Perawatan' | 'Kendala Lapangan'

export type Distribution = 'Dijual Langsung' | 'Diolah'

export interface Treatment {
  dosis: string
  tanggal: string
}

export interface Cost {
  benih: number
  pupuk: number
  tenagaKerja: number
}

export interface Batch {
  id: string
  commodity: string
  group: string
  targetKg: number
  status: BatchStatus
  notes: string
  needsChitosan: boolean
  treatment: Treatment | null
  harvestKg: number | null
  distribution: Distribution | null
  cost: Cost | null
  financeValidated: boolean
}

export interface Activity {
  id: string
  batchId: string
  date: string
  stage: ActivityStage
  desc: string
  photo: string
}

// Turunan dari Batch, dipakai khusus untuk tampilan biaya/HPP
export interface BatchWithCost extends Batch {
  total: number
  hpp: number | null
}
