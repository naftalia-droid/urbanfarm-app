import type { Activity, Batch, Land, User } from '../types'

// NOTE: data di file ini sekadar mock untuk development.
// Saat backend siap, ganti pemanggilannya dengan fetch ke API sungguhan.

export const mockUsers: User[] = [
  {
    name: 'Budi Santoso',
    email: 'demo.operasional@urbanfarm.io',
    password: 'demo123',
    role: 'OPERASIONAL',
    extra: 'Poktan Sumber Makmur',
  },
  {
    name: 'Dr. Siti Aminah',
    email: 'demo.perencana@urbanfarm.io',
    password: 'demo123',
    role: 'PERENCANA',
    extra: '',
  },
  {
    name: 'Agus Pratama',
    email: 'demo.manajer@urbanfarm.io',
    password: 'demo123',
    role: 'MANAJER',
    extra: '',
  },
  {
    name: 'Rina Wulandari',
    email: 'demo.mitra@urbanfarm.io',
    password: 'demo123',
    role: 'MITRA',
    extra: 'Tim Riset ITS-04',
  },
  {
    name: 'Ahmad Fauzi',
    email: 'demo.pengawas@urbanfarm.io',
    password: 'demo123',
    role: 'PENGAWAS',
    extra: '',
  },
]

export const mockLands: Land[] = [
  {
    id: 'L-001',
    name: 'Lahan Blok A-03',
    area: 50,
    commodity: 'Pakcoy',
    sarana: 'Green house, pompa air',
    synced: true,
  },
  {
    id: 'L-002',
    name: 'Lahan Blok B-12',
    area: 100,
    commodity: 'Selada Hijau',
    sarana: 'Rak hidroponik',
    synced: true,
  },
  {
    id: 'L-003',
    name: 'Lahan Blok C-01',
    area: 25,
    commodity: 'Bayam Merah',
    sarana: 'Mulsa, pupuk organik',
    synced: false,
  },
]

export const mockBatches: Batch[] = [
  {
    id: 'BATCH-2026-001',
    commodity: 'Selada Hijau',
    group: 'Poktan Sumber Makmur',
    targetKg: 120,
    status: 'Menunggu Review',
    notes: '',
    needsChitosan: true,
    treatment: null,
    harvestKg: null,
    distribution: null,
    cost: null,
    financeValidated: false,
  },
  {
    id: 'BATCH-2026-002',
    commodity: 'Pakcoy',
    group: 'Poktan Tani Jaya',
    targetKg: 80,
    status: 'Disetujui',
    notes: 'Sudah oke, lanjut ke lapangan.',
    needsChitosan: false,
    treatment: null,
    harvestKg: null,
    distribution: null,
    cost: null,
    financeValidated: false,
  },
  {
    id: 'BATCH-2026-003',
    commodity: 'Bayam Merah',
    group: 'Poktan Hijau Lestari',
    targetKg: 60,
    status: 'Siap Panen',
    notes: '',
    needsChitosan: true,
    treatment: null,
    harvestKg: null,
    distribution: null,
    cost: { benih: 150000, pupuk: 220000, tenagaKerja: 400000 },
    financeValidated: false,
  },
]

export const mockActivities: Activity[] = [
  {
    id: 'A-001',
    batchId: 'BATCH-2026-002',
    date: '2026-08-10',
    stage: 'Tanam',
    desc: 'Penanaman bibit pakcoy di blok A-03.',
    photo: 'log-tanam-01.jpg',
  },
]

export function generateBatchId(existingCount: number): string {
  return `BATCH-2026-${String(existingCount + 1).padStart(3, '0')}`
}

export function generateLandId(existingCount: number): string {
  return `L-${String(existingCount + 1).padStart(3, '0')}`
}

export function generateActivityId(existingCount: number): string {
  return `A-${String(existingCount + 1).padStart(3, '0')}`
}
