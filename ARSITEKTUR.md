# Analisis Arsitektur & Struktur Kode: Urban Farm App

Dokumen ini menjelaskan secara menyeluruh arsitektur kode, pola organisasi folder, pemisahan frontend-backend, penempatan data dummy, serta alur kerja aplikasi **Urban Farm App**.

---

## 1. Pola Pembagian Struktur (Folder Organization Pattern)

Aplikasi ini diorganisasikan menggunakan pola **Layered / Component-Driven Architecture (Pemisahan Berdasarkan Tanggung Jawab Teknis)** dengan pendekatan **Single Page Application (SPA) State Management**.

Repository ini **tidak** menggunakan pemisahan domain vertikal (misal membuat folder terpisah `/user`, `/panen`, `/lahan`), melainkan memisahkan kode berdasarkan perannya dalam aplikasi:

```
urbanfarm-app/
├── app/               # Application Entry Point & Global State Orchestrator
├── components/        # Lapisan Tampilan (UI Components)
│   ├── auth/          # Sub-komponen Autentikasi (Login, Register)
│   ├── layout/        # Komponen Kerangka (Header, Sidebar, Access Guard)
│   ├── pages/         # View / Tampilan Modul (Halaman Konten)
│   └── ui/            # Komponen Primitif Reusable (Card, Table, Modal, Badge, dll.)
├── config/            # Konfigurasi Global & RBAC Rules
├── data/              # Data Mock / Dummy & State Initializer
├── lib/               # Utility Functions & Style Helpers
├── types/             # Kontrak Tipe Data (TypeScript Interfaces & Types)
└── public/            # File Aset Statis
```

### Karakteristik Arsitektur yang Diterapkan:
1. **Orchestrator Pattern di `app/page.tsx`:** Seluruh state utama aplikasi (`users`, `currentUser`, `lands`, `batches`, `activities`, `role`, `currentPage`) disimpan secara terpusat di `app/page.tsx`. Halaman ini bertindak seperti *State Controller*.
2. **Atomic / Primitive UI di `components/ui/`:** Komponen dasar seperti Card, Table, Field, Modal, dan BadgeStatus dibuat modular agar dapat dipakai berulang kali di berbagai halaman.
3. **Smart Components / Views di `components/pages/`:** Folder `components/pages` bukan merupakan rute Next.js standar, melainkan komponen tampilan (*views*) yang di-render secara dinamis di `app/page.tsx` berdasarkan navigasi sidebar dan hak akses role (`Role-Based Access Control`).

---

## 2. Pemisahan Frontend dan Backend

Saat ini, aplikasi ini adalah **100% Client-Side Frontend (Pure Frontend Prototype / SPA)**.

- **Status Saat Ini:**
  - Tidak ada backend terpisah (seperti server Express, NestJS, Go, Laravel, atau folder `server/`).
  - Belum ada API Routes Next.js (tidak terdapat folder `app/api/`).
  - Seluruh manipulasi data (registrasi user baru, penambahan lahan, input aktivitas, approval manajer, validasi biaya) terjadi **langsung di memory state browser** (`useState` pada React).
- **Kesiapan untuk Integrasi Backend:**
  - Kode sudah dirancang rapi menggunakan TypeScript interfaces (`types/index.ts`) dan mock data terisolasi.
  - Untuk menghubungkan ke backend nyata di masa mendatang, cukup mengganti fungsi-fungsi mutasi state di `app/page.tsx` dan `data/mockData.ts` dengan pemanggilan HTTP client (`fetch`, `axios`, atau `TanStack Query / SWR`) menuju REST API atau Next.js Route Handlers.

---

## 3. Penempatan Data Dummy (Mock Data)

Data dummy diletakkan dengan sangat rapi dan **terpusat di dalam folder khusus**, yaitu:

📁 **`data/mockData.ts`**

Data **TIDAK** di-hardcode secara acak di dalam file komponen UI (`components/pages/*`). 

### Isi dari `data/mockData.ts`:
1. **`mockUsers`**: Daftar akun demo lengkap untuk 5 role (Operasional, Perencana, Manajer, Mitra, Pengawas) dengan email dan password default `demo123`.
2. **`mockLands`**: Data awal lahan pertanian percontohan (Blok A-03, B-12, C-01).
3. **`mockBatches`**: Data siklus tanam/produksi (status, target panen kg, kebutuhan chitosan, biaya operasional).
4. **`mockActivities`**: Log catatan aktivitas lapangan (tahap tanam, tanggal, foto).
5. **ID Generator Helpers**: Fungsi pembuat ID otomatis (`generateBatchId`, `generateLandId`, `generateActivityId`).

Data mock ini diimpor oleh `app/page.tsx` sebagai nilai *initial state* React (`useState(mockLands)`, `useState(mockBatches)`, dll.).

---

## 4. Rincian Pohon Direktori (Tree Overview) & Fungsinya

Berikut adalah rincian lengkap struktur folder utama beserta fungsi dan file di dalamnya:

```text
urbanfarm-app/
├── app/
│   ├── globals.css             # Konfigurasi Tailwind CSS v4 dan variabel warna kustom
│   ├── layout.tsx              # Root HTML Layout Next.js (Font Geist, Metadata)
│   └── page.tsx                # Halaman Utama (Main State Manager, Router Switcher, Auth Guard)
│
├── components/
│   ├── auth/
│   │   ├── AuthScreen.tsx      # Tampilan pembungkus login & register
│   │   ├── LoginForm.tsx       # Form login dengan pemilihan demo user / input kredensial
│   │   └── RegisterForm.tsx    # Form registrasi user baru dengan pemilihan Role
│   │
│   ├── layout/
│   │   ├── AccessRestricted.tsx # Tampilan peringatan ketika role tidak berhak membuka modul
│   │   ├── Header.tsx          # Navigasi atas (informasi user yang aktif & judul halaman)
│   │   └── Sidebar.tsx         # Menu navigasi samping dengan filter menu sesuai Role pengguna
│   │
│   ├── pages/                  # Modul/View Halaman Aplikasi
│   │   ├── ActivityPage.tsx    # Modul log aktivitas harian pertanian & upload foto aktivitas
│   │   ├── ApprovalPage.tsx    # Modul persetujuan rencana tanam (khusus Manajer)
│   │   ├── FinancePage.tsx     # Modul analisis HPP, biaya operasional, dan dashboard performa
│   │   ├── HarvestPage.tsx     # Modul pencatatan hasil panen & perlakuan riset chitosan
│   │   ├── LandInputPage.tsx   # Modul pendataan dan inventarisasi lahan & sarana pertanian
│   │   └── PlanningPage.tsx    # Modul perencanaan batch tanam baru & target komoditas
│   │
│   └── ui/                     # Komponen UI Primitif Reusable
│       ├── BadgeStatus.tsx     # Badge penanda status (Disetujui, Menunggu Review, Revisi, dll.)
│       ├── Card.tsx            # Komponen kotak pembungkus konten bergaya clean
│       ├── Field.tsx           # Wrapper label dan input form
│       ├── Modal.tsx           # Komponen pop-up dialog
│       ├── StatCard.tsx        # Card ringkasan statistik metrik data
│       └── Table.tsx           # Komponen tabel data generik
│
├── config/
│   └── roles.ts                # Konfigurasi Master Role (5 Role), Ikon, serta Mapping Hak Akses Modul
│
├── data/
│   └── mockData.ts             # Sumber data awal (dummy database) & fungsi ID generator
│
├── lib/
│   └── styles.ts               # Utility pemetaan status badge dan styling class Tailwind
│
├── types/
│   └── index.ts                # Definisi TypeScript Interface & Tipe Data untuk seluruh modul
│
├── public/                     # Folder aset statis (ikon, gambar publik)
├── package.json                # Dependensi proyek (Next.js 16, React 19, Tailwind v4, Lucide)
├── tsconfig.json               # Konfigurasi TypeScript compiler
└── README.md                   # Dokumentasi instalasi, fitur, dan overview proyek
```

---

## 5. Ringkasan Alur Kerja Aplikasi (Workflow Overview)

```mermaid
flowchart TD
    A[Pengguna Buka Aplikasi] --> B{Sudah Login?}
    B -- Belum --> C[Tampilkan AuthScreen / LoginForm / RegisterForm]
    C -->|Login Sukses / Register| D[Simpan State currentUser & Role]
    B -- Sudah --> E[Render Layout: Header & Sidebar]
    D --> E
    E --> F[Sidebar Menampilkan Menu Berdasarkan Hak Akses Role]
    F --> G[Pengguna Memilih Menu]
    G --> H{Apakah Role Diizinkan?}
    H -- Tidak --> I[Tampilkan AccessRestricted]
    H -- Ya --> J[Render View Modul: LandInput / Planning / Approval / Activity / Harvest / Finance]
    J --> K[Manipulasi Data di Memory State app/page.tsx]
```

### Kesimpulan Arsitektur
Arsitektur aplikasi ini sangat **terstruktur, bersih (*clean code*), dan modular**. Meskipun saat ini beroperasi secara *client-side* dengan *mock data*, strukturnya sudah siap (*production-ready pattern*) untuk diintegrasikan dengan REST API / GraphQL / Database nyata di masa mendatang tanpa perlu merombak komponen UI secara besar-besaran.
