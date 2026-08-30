import type { LucideIcon } from 'lucide-react'

export type RoleId =
  | 'OPERASIONAL'
  | 'PERENCANA'
  | 'MANAJER'
  | 'MITRA'
  | 'PENGAWAS'
  | 'SUPERADMIN'

export type PageId =
  | 'dashboard'
  | 'land-input'
  | 'planning'
  | 'approval'
  | 'activity'
  | 'harvest'
  | 'sorting-packaging'
  | 'finance'
  | 'profil'

export interface RoleConfig {
  id: RoleId
  label: string
  icon: LucideIcon
  extraField: string | null
}

export interface PageConfig {
  id: PageId
  label: string
  path: string
  icon: LucideIcon
  roles: RoleId[]
}

export interface User {
  name: string
  email: string
  password: string
  role: RoleId
  extra: string
  phone?: string
}

export type MediaTanam = 'Poly Bag' | 'Kolam' | 'Tanah' | 'Pipa Hidroponik'
export type SumberAir = 'PDAM' | 'Sumur' | 'Sungai' | 'Air Laut'

export interface Land {
  id: string
  name: string
  address: string
  latitude: string
  longitude: string
  mediaTanam: MediaTanam
  sumberAir: SumberAir
  sarana: string
  prasarana: string
  // Pemilik / kelompok tani yang mengelola lahan ini
  owner: string
  // Dipertahankan agar halaman lain (Perencanaan Produksi, dst) tidak error.
  // Boleh dihapus nanti kalau memang sudah tidak dipakai di mana pun.
  area?: number
  commodity?: string
}

export type BatchStatus =
  | 'Belum Dimulai'
  | 'Sedang Diproduksi'
  | 'Sudah Panen'
  | 'Selesai'

export type ActivityStage = 'Tanam' | 'Perawatan' | 'Panen'

export type Distribution = 'Langsung Dijual' | 'Diolah Lebih Lanjut'
export type SortQuality = 'Kurang Baik' | 'Cukup' | 'Baik'

export interface Treatment {
  dosis: string
  tanggal: string
}

// Satu baris kebutuhan treatment: Jenis, Jumlah, Satuan (isian manual user)
export interface TreatmentItem {
  jenis: string
  jumlah: number
  satuan: string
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
  status: BatchStatus
  notes: string

  // --- Rencana Produksi (field baru, Modul 2) ---
  seedQty: number | null
  seedUnit: string
  targetHarvestQty: number | null
  targetHarvestUnit: string
  plantingDate: string
  estimatedHarvestDate: string
  fertilizerQty: number | null
  fertilizerUnit: string
  treatments: TreatmentItem[]

  // --- Dipertahankan agar halaman lain (Approval, Harvest, Finance) tidak error ---
  // Diisi otomatis dari field baru di atas saat rencana dibuat.
  targetKg: number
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