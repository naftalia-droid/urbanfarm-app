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
    address: 'Jl. Kebun Raya No. 12, Surabaya',
    latitude: '-7.2575',
    longitude: '112.7521',
    mediaTanam: 'Poly Bag',
    sumberAir: 'PDAM',
    sarana: 'Green house, pompa air',
    prasarana: 'Jalan akses, jaringan listrik',
    area: 50,
    commodity: 'Pakcoy',
    synced: true,
  },
  {
    id: 'L-002',
    name: 'Lahan Blok B-12',
    address: 'Jl. Tani Makmur No. 5, Surabaya',
    latitude: '-7.2801',
    longitude: '112.7378',
    mediaTanam: 'Pipa Hidroponik',
    sumberAir: 'Sumur',
    sarana: 'Rak hidroponik',
    prasarana: 'Atap plastik UV',
    area: 100,
    commodity: 'Selada Hijau',
    synced: true,
  },
  {
    id: 'L-003',
    name: 'Lahan Blok C-01',
    address: 'Jl. Hijau Lestari No. 8, Surabaya',
    latitude: '-7.2650',
    longitude: '112.7600',
    mediaTanam: 'Tanah',
    sumberAir: 'Sungai',
    sarana: 'Mulsa, pupuk organik',
    prasarana: 'Pagar keliling',
    area: 25,
    commodity: 'Bayam Merah',
    synced: false,
  },
]

export const mockBatches: Batch[] = [
  {
    id: 'BATCH-2026-001',
    commodity: 'Selada Hijau',
    group: 'Poktan Sumber Makmur',
    status: 'Belum Dimulai',
    notes: '',
    seedQty: 500,
    seedUnit: 'gram',
    targetHarvestQty: 120,
    targetHarvestUnit: 'Kg',
    plantingDate: '2026-08-05',
    estimatedHarvestDate: '2026-09-02',
    fertilizerQty: 10,
    fertilizerUnit: 'Kg',
    treatments: [{ jenis: 'Nano-chitosan', jumlah: 5, satuan: 'ml' }],
    // compat
    targetKg: 120,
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
    status: 'Sedang Diproduksi',
    notes: '',
    seedQty: 300,
    seedUnit: 'gram',
    targetHarvestQty: 80,
    targetHarvestUnit: 'Kg',
    plantingDate: '2026-07-28',
    estimatedHarvestDate: '2026-08-25',
    fertilizerQty: 6,
    fertilizerUnit: 'Kg',
    treatments: [],
    // compat
    targetKg: 80,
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
    status: 'Sudah Panen',
    notes: '',
    seedQty: 250,
    seedUnit: 'gram',
    targetHarvestQty: 60,
    targetHarvestUnit: 'Kg',
    plantingDate: '2026-07-15',
    estimatedHarvestDate: '2026-08-12',
    fertilizerQty: 5,
    fertilizerUnit: 'Kg',
    treatments: [{ jenis: 'Nano-chitosan', jumlah: 5, satuan: 'ml' }],
    // compat
    targetKg: 60,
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