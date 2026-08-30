import {
  Sprout,
  ClipboardList,
  CheckSquare,
  FlaskConical,
  LineChart,
  NotebookPen,
  MapPin,
  Beaker,
  PackageSearch,
} from 'lucide-react'
import type { PageConfig, RoleConfig, RoleId } from '../types'

export const ROLES: RoleConfig[] = [
  {
    id: 'OPERASIONAL',
    label: 'Operasional (Poktan)',
    icon: Sprout,
    extraField: 'Nama Kelompok Tani / Lokasi Lahan',
  },
  {
    id: 'PERENCANA',
    label: 'Perencana Akademik (UNESA)',
    icon: ClipboardList,
    extraField: null,
  },
  {
    id: 'MANAJER',
    label: 'Manajer Pertanian',
    icon: CheckSquare,
    extraField: null,
  },
  {
    id: 'MITRA',
    label: 'Mitra Riset (ITS)',
    icon: FlaskConical,
    extraField: 'ID Tim Riset',
  },
  {
    id: 'PENGAWAS',
    label: 'Pengawas Dinas / Peneliti (DKPP-BRIDA)',
    icon: LineChart,
    extraField: null,
  },
]

export function roleLabel(id: RoleId): string {
  return ROLES.find((r) => r.id === id)?.label ?? id
}

export const PAGES: PageConfig[] = [
  {
    id: 'land-input',
    label: 'Data Lahan',
    icon: MapPin,
    roles: ['OPERASIONAL'],
  },
  {
    id: 'planning',
    label: 'Perencanaan Produksi',
    icon: ClipboardList,
    roles: ['PERENCANA'],
  },
  {
    id: 'approval',
    label: 'Approval Rencana',
    icon: CheckSquare,
    roles: ['MANAJER'],
  },
  {
    id: 'activity',
    label: 'Laporan Aktivitas Harian',
    icon: NotebookPen,
    roles: ['OPERASIONAL'],
  },
  {
    id: 'harvest',
    label: 'Panen & Treatment',
    icon: Beaker,
    roles: ['OPERASIONAL', 'MITRA'],
  },
  {
    id: 'sorting-packaging',
    label: 'Sortasi & Packaging',
    icon: PackageSearch,
    roles: ['OPERASIONAL'],
  },
  {
    id: 'finance',
    label: 'Biaya, HPP & Dashboard',
    icon: LineChart,
    roles: ['PERENCANA', 'MANAJER', 'PENGAWAS'],
  },
]

export function firstAllowedPage(role: RoleId): PageConfig | undefined {
  return PAGES.find((p) => p.roles.includes(role))
}