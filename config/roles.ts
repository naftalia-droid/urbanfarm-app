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
  LayoutDashboard,
  UserCog,
  ShieldCheck,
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
  {
    id: 'SUPERADMIN',
    label: 'Super Admin',
    icon: ShieldCheck,
    extraField: null,
  },
]

export function roleLabel(id: RoleId): string {
  return ROLES.find((r) => r.id === id)?.label ?? id
}

export const PAGES: PageConfig[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    path: '/dashboard',
    icon: LayoutDashboard,
    roles: ['OPERASIONAL', 'PERENCANA', 'MANAJER', 'MITRA', 'PENGAWAS', 'SUPERADMIN'],
  },
  {
    id: 'land-input',
    label: 'Data Lahan',
    path: '/data-lahan',
    icon: MapPin,
    roles: ['OPERASIONAL', 'SUPERADMIN'],
  },
  {
    id: 'planning',
    label: 'Perencanaan Produksi',
    path: '/perencanaan',
    icon: ClipboardList,
    roles: ['PERENCANA', 'SUPERADMIN'],
  },
  {
    id: 'approval',
    label: 'Approval Rencana',
    path: '/approval',
    icon: CheckSquare,
    roles: ['MANAJER', 'SUPERADMIN'],
  },
  {
    id: 'activity',
    label: 'Laporan Aktivitas Harian',
    path: '/aktivitas',
    icon: NotebookPen,
    roles: ['OPERASIONAL', 'SUPERADMIN'],
  },
  {
    id: 'harvest',
    label: 'Panen & Treatment',
    path: '/panen',
    icon: Beaker,
    roles: ['OPERASIONAL', 'MITRA', 'SUPERADMIN'],
  },
  {
    id: 'sorting-packaging',
    label: 'Sortasi & Packaging',
    path: '/sortasi',
    icon: PackageSearch,
    roles: ['OPERASIONAL', 'SUPERADMIN'],
  },
  {
    id: 'finance',
    label: 'Biaya, HPP & Dashboard',
    path: '/finance',
    icon: LineChart,
    roles: ['PERENCANA', 'MANAJER', 'PENGAWAS', 'SUPERADMIN'],
  },
  {
    id: 'profil',
    label: 'Profil & Pengaturan',
    path: '/profil',
    icon: UserCog,
    roles: ['OPERASIONAL', 'PERENCANA', 'MANAJER', 'MITRA', 'PENGAWAS', 'SUPERADMIN'],
  },
]

export function firstAllowedPage(role: RoleId): PageConfig | undefined {
  return PAGES.find((p) => p.roles.includes(role))
}

/** Mengembalikan daftar halaman yang boleh muncul di sidebar untuk role tertentu.
 *  Halaman 'profil' tidak ditampilkan di sidebar (diakses lewat Header). */
export function sidebarPages(role: RoleId): PageConfig[] {
  return PAGES.filter(
    (p) => p.id !== 'profil' && p.roles.includes(role),
  )
}

/** Cari PageConfig berdasarkan pathname (misal '/data-lahan'). */
export function pageByPath(pathname: string): PageConfig | undefined {
  return PAGES.find((p) => p.path === pathname)
}