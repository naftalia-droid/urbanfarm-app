// ============================================================
// SEED USERS — Akun dummy untuk development / demo.
// Hapus file ini (atau ganti isi) saat sudah terhubung database.
// ============================================================

import type { User } from '../types'

export const seedUsers: User[] = [
  {
    name: 'Poktan Sumber Makmur',
    email: 'poktan1@brida.com',
    password: 'Surabayahebat',
    role: 'OPERASIONAL',
    extra: 'Poktan Sumber Makmur',
  },
  {
    name: 'Dr. Siti Aminah',
    email: 'perencanaakademik@brida.com',
    password: 'Surabayahebat',
    role: 'PERENCANA',
    extra: '',
  },
  {
    name: 'Agus Pratama',
    email: 'manajerpertanian@brida.com',
    password: 'Surabayahebat',
    role: 'MANAJER',
    extra: '',
  },
  {
    name: 'Super Admin',
    email: 'superadmin@brida.com',
    password: 'Surabayahebat',
    role: 'SUPERADMIN',
    extra: '',
  },
]
