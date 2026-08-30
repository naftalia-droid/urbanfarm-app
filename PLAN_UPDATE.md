# 📋 PLAN UPDATE — UrbanFarm App Restructuring

> **Tanggal:** 30 Agustus 2026  
> **Status:** 🟡 DRAFT — Menunggu persetujuan sebelum eksekusi

---

## 1. Ringkasan Perubahan

Saat ini seluruh aplikasi berjalan di `localhost:3000` saja (SPA murni, semua halaman di-render conditional di satu `page.tsx`). Update ini akan **memecah** aplikasi menjadi multi-page routing menggunakan Next.js App Router, menyederhanakan halaman login, dan menyesuaikan konten dashboard per role.

---

## 2. Perubahan Struktur Routing (URL per Halaman)

### Kondisi Saat Ini
```
localhost:3000          → Semua (login + semua halaman via conditional render)
```

### Target Routing Baru
```
/                       → Redirect ke /login
/login                  → Halaman login (email + password saja)
/dashboard              → Dashboard utama (landing page setelah login, per role)
/data-lahan             → Data Lahan (Poktan + Superadmin)
/perencanaan            → Perencanaan Produksi (Perencana Akademik + Superadmin)
/approval               → Approval Rencana (Manajer + Superadmin)
/aktivitas              → Laporan Aktivitas Harian (Poktan + Superadmin)
/panen                  → Panen & Treatment (Poktan + Superadmin)
/sortasi                → Sortasi & Packaging (Poktan + Superadmin)
/finance                → Biaya, HPP & Dashboard (tetap, belum ada update)
/profil                 → Halaman Profil & Setting (semua role)
```

### Struktur Folder `app/` Baru
```
app/
├── layout.tsx                     ← Root layout (font, html, body)
├── page.tsx                       ← Redirect ke /login
├── globals.css
│
├── login/
│   └── page.tsx                   ← Halaman login (email + password)
│
├── (protected)/                   ← Route group: semua halaman yg butuh auth
│   ├── layout.tsx                 ← Shared layout (Sidebar + Header + auth guard)
│   ├── dashboard/
│   │   └── page.tsx               ← Dashboard per role (tombol navigasi menu)
│   ├── data-lahan/
│   │   └── page.tsx               ← Data Lahan
│   ├── perencanaan/
│   │   └── page.tsx               ← Perencanaan Produksi
│   ├── approval/
│   │   └── page.tsx               ← Approval Rencana
│   ├── aktivitas/
│   │   └── page.tsx               ← Laporan Aktivitas Harian
│   ├── panen/
│   │   └── page.tsx               ← Panen & Treatment
│   ├── sortasi/
│   │   └── page.tsx               ← Sortasi & Packaging
│   ├── finance/
│   │   └── page.tsx               ← Biaya, HPP & Dashboard (tetap)
│   └── profil/
│       └── page.tsx               ← Profil & Setting
```

> **Catatan:** `(protected)` adalah Route Group (tidak muncul di URL). Di dalamnya ada `layout.tsx` yang menampilkan Sidebar + Header + cek autentikasi. Jadi URL tetap `/dashboard`, `/data-lahan`, dst. — bukan `/protected/dashboard`.

---

## 3. State Management — Context Provider

Saat ini semua state (user, lands, batches, activities) di-manage di satu file `page.tsx`. Karena sekarang dipecah ke multi-page, **perlu dipindah ke React Context** agar state tersedia di semua halaman.

### File Baru: `context/AppContext.tsx`
- Menyimpan state: `currentUser`, `lands`, `batches`, `activities`
- Menyediakan action: `login`, `logout`, `addLand`, `addBatch`, `updateBatch`, `addActivity`, `updateProfile`
- Wrap di `(protected)/layout.tsx` sebagai Provider

### File Baru: `context/AuthContext.tsx`
- Khusus state autentikasi: `currentUser`, `login()`, `logout()`
- Wrap di root `app/layout.tsx` atau `(protected)/layout.tsx`
- Redirect ke `/login` kalau belum login

---

## 4. Halaman Login — Penyederhanaan

### Yang Dihilangkan
- ❌ Tab "Daftar Akun Baru" / Register
- ❌ Tombol akses cepat demo per role
- ❌ Link "Belum punya akun? DAFTAR"
- ❌ Link "Lupa password?"
- ❌ Checkbox "Remember me"
- ❌ Panel kiri dengan kartu role

### Yang Dipertahankan / Dibuat Baru
- ✅ Form login: **Email** + **Password** + tombol **Log In**
- ✅ Branding UrbanFarm tetap ada (logo, judul)
- ✅ Desain tetap elegan (panel kiri boleh tetap tapi tanpa kartu role, lebih minimalis)
- ✅ Error message kalau email/password salah

### File yang Berubah
| File | Aksi |
|------|------|
| `app/login/page.tsx` | **[NEW]** Halaman login standalone |
| `components/auth/AuthScreen.tsx` | **[HAPUS]** Tidak dipakai lagi |
| `components/auth/RegisterForm.tsx` | **[HAPUS]** Tidak dipakai lagi |
| `components/auth/LoginForm.tsx` | **[MODIFY]** Sederhanakan: hilangkan akses cepat, remember me, lupa password |

---

## 5. Akun Dummy (Seeder)

### File Baru: `data/seedUsers.ts`

Berisi daftar akun tetap yang bisa dipakai login. Nanti tinggal dihapus/diganti saat sudah koneksi database.

| Email | Password | Role | Nama |
|-------|----------|------|------|
| `poktan1@brida.com` | `Surabayahebat` | OPERASIONAL | Poktan Sumber Makmur |
| `perencanaakademik@brida.com` | `Surabayahebat` | PERENCANA | Dr. Siti Aminah |
| `manajerpertanian@brida.com` | `Surabayahebat` | MANAJER | Agus Pratama |
| `superadmin@brida.com` | `Surabayahebat` | SUPERADMIN | Super Admin |

### Perubahan Type
- `RoleId` ditambah: `'SUPERADMIN'`
- `PageId` ditambah: `'dashboard'` dan `'profil'`

---

## 6. Role-Based Dashboard (`/dashboard`)

Semua role saat login masuk ke `/dashboard` terlebih dahulu. Isinya adalah **card-card navigasi** (shortcut) ke menu yang tersedia untuk role tersebut. Sidebar tetap ada di kiri.

### 6.1 — Dashboard Operasional (Poktan)
Card navigasi ke:
- 📍 Data Lahan
- 📝 Laporan Aktivitas Harian
- 🌾 Panen & Treatment
- 📦 Sortasi & Packaging

### 6.2 — Dashboard Perencana Akademik
Card navigasi ke:
- 📍 Data Lahan (view, info lahan per poktan)
- 📋 Perencanaan Produksi

### 6.3 — Dashboard Manajer Pertanian
Card navigasi ke:
- ✅ Approval Rencana
- 📜 Riwayat Rencana

### 6.4 — Dashboard Superadmin
Card navigasi ke **semua menu** yang ada di aplikasi.

---

## 7. Detail Per Halaman

### 7.1 — Data Lahan (`/data-lahan`) — Poktan + Superadmin

**Perubahan:**
- ❌ Hapus kolom "Status Integrasi" (`synced`) dari tabel dan form
- ✅ Tetap bisa input data lahan baru
- ✅ Tabel data lahan yang terdaftar untuk akun poktan tersebut
- ✅ Superadmin bisa lihat semua lahan dari semua poktan

### 7.2 — Laporan Aktivitas Harian (`/aktivitas`) — Poktan + Superadmin

**Perubahan:**
- ✅ Tabel tugas aktif yang bisa dilihat (tetap)
- ✅ Tabel laporan aktivitas harian dengan:
  - 🔍 **Search** (cari berdasarkan keyword)
  - 🏷️ **Filter** berdasarkan tahapan (Tanam / Perawatan / Panen)
- ✅ Bagian kendala poktan tetap ada di bawah
- ✅ Superadmin bisa lihat semua aktivitas

### 7.3 — Panen & Sortasi (`/panen`, `/sortasi`) — Poktan + Superadmin

**Perubahan:**
- ✅ Samakan dulu dengan yang sekarang
- ✅ Rapihin filter dan search di tabel

### 7.4 — Perencanaan Produksi (`/perencanaan`) — Perencana Akademik + Superadmin

**Konten halaman:**

**Bagian 1: Data Lahan Tersedia per Poktan**
- Satu card per poktan, atau tabel yang bisa di-expand per poktan
- Isi: daftar nama lahan per poktan
- Klik lahan → tampil info lengkap (modal/detail)
- 🔍 **Search** bisa cari berdasarkan nama poktan atau nama lahan
- 🏷️ **Dropdown filter** untuk pilih/cari poktan tertentu

**Bagian 2: Perencanaan Produksi**
- Card/form untuk susun rencana baru
- Tabel rencana produksi yang sudah dibuat
- Urutan default: **terbaru** (berdasarkan tanggal dibuat)
- 🔍 **Search** keyword
- 🏷️ **Filter** berdasarkan poktan

### 7.5 — Approval Rencana (`/approval`) — Manajer + Superadmin

**Perubahan:**
- ✅ Tabel approval diurutkan dari yang terbaru
- 🔍 **Search** keyword
- 🏷️ **Filter** berdasarkan poktan / status
- ✅ Bagian riwayat rencana juga diurutkan terbaru + search + filter

### 7.6 — Biaya, HPP & Dashboard (`/finance`)

**Tidak ada update.** Tetap seperti sekarang.

### 7.7 — Profil & Setting (`/profil`)

**Perubahan:**
- Pindahkan dari modal di Sidebar → **halaman sendiri** di `/profil`
- Klik avatar/nama di kanan atas Header → navigasi ke `/profil`
- Isi tetap sama: edit nama, email, HP, ganti password

---

## 8. Superadmin — Akses Penuh

- Bisa mengakses **semua menu** di sidebar
- Semua CRUD (input, edit, hapus) bisa dilakukan termasuk input master data
- Semua tabel dan data bisa dilihat (tidak difilter per poktan)
- Sidebar menampilkan semua menu yang ada

---

## 9. Perubahan Sidebar & Header

### Sidebar
- Menu ditampilkan sesuai role (tetap)
- Superadmin menampilkan semua menu
- Navigasi pakai `<Link>` Next.js bukan `onPageChange` state
- Profil/setting bukan modal lagi, tapi link ke `/profil`
- Highlight active page berdasarkan `pathname`

### Header
- Klik avatar/nama di kanan atas → masuk ke `/profil`
- Breadcrumb / judul halaman tetap

---

## 10. Daftar File yang Terpengaruh

### File Baru
| File | Keterangan |
|------|------------|
| `data/seedUsers.ts` | Akun dummy untuk login |
| `context/AppContext.tsx` | Global state provider |
| `app/login/page.tsx` | Halaman login baru |
| `app/(protected)/layout.tsx` | Shared layout (sidebar + header + auth guard) |
| `app/(protected)/dashboard/page.tsx` | Dashboard per role |
| `app/(protected)/data-lahan/page.tsx` | Data Lahan |
| `app/(protected)/perencanaan/page.tsx` | Perencanaan Produksi |
| `app/(protected)/approval/page.tsx` | Approval Rencana |
| `app/(protected)/aktivitas/page.tsx` | Laporan Aktivitas Harian |
| `app/(protected)/panen/page.tsx` | Panen & Treatment |
| `app/(protected)/sortasi/page.tsx` | Sortasi & Packaging |
| `app/(protected)/finance/page.tsx` | Biaya HPP (pindah routing) |
| `app/(protected)/profil/page.tsx` | Profil & Setting |

### File yang Dimodifikasi
| File | Perubahan |
|------|-----------|
| `app/page.tsx` | Redirect ke `/login` |
| `app/layout.tsx` | Update metadata, wrap context provider |
| `types/index.ts` | Tambah `SUPERADMIN` ke `RoleId`, update `PageId` |
| `config/roles.ts` | Tambah role SUPERADMIN, update PAGES dengan path URL |
| `data/mockData.ts` | Ganti `mockUsers` referensi ke seedUsers |
| `components/layout/Sidebar.tsx` | Navigasi pakai `<Link>`, hapus modal profil |
| `components/layout/Header.tsx` | Tambah link ke `/profil` di avatar |
| `components/pages/LandInputPage.tsx` | Hapus kolom synced/status integrasi |
| `components/pages/ActivityPage.tsx` | Tambah search & filter tahapan |
| `components/pages/PlanningPage.tsx` | Tambah search & filter poktan, info lahan per poktan |
| `components/pages/ApprovalPage.tsx` | Tambah search, filter, urutan terbaru |
| `components/pages/HarvestPage.tsx` | Rapihin filter |
| `components/pages/SortingPackagingPage.tsx` | Rapihin filter |

### File yang Dihapus
| File | Alasan |
|------|--------|
| `components/auth/AuthScreen.tsx` | Diganti halaman login baru |
| `components/auth/RegisterForm.tsx` | Tidak ada fitur registrasi |

---

## 11. Urutan Pengerjaan

| # | Tahap | Estimasi |
|---|-------|----------|
| 1 | Setup types baru (`SUPERADMIN`, `PageId` update) + `seedUsers.ts` | Kecil |
| 2 | Buat `context/AppContext.tsx` (state management) | Sedang |
| 3 | Restructure folder routing di `app/` | Sedang |
| 4 | Buat halaman `/login` (sederhana) | Kecil |
| 5 | Buat `(protected)/layout.tsx` (sidebar + header + auth guard) | Sedang |
| 6 | Buat halaman `/dashboard` per role | Sedang |
| 7 | Migrasi halaman-halaman lama ke routing baru | Besar |
| 8 | Update Sidebar (pakai `<Link>`, hapus modal profil) | Sedang |
| 9 | Buat halaman `/profil` | Kecil |
| 10 | Tambahkan search & filter di halaman aktivitas, perencanaan, approval | Sedang |
| 11 | Hapus synced dari data lahan | Kecil |
| 12 | Testing keseluruhan per role | Besar |

---

## 12. Yang TIDAK Berubah

- ❌ Halaman HPP / Finance — tidak ada update
- ❌ Styling/tema keseluruhan — tetap emerald/dark theme
- ❌ Komponen UI dasar (Modal, Field, dll) — tetap

---

> **⚠️ PENTING:** Dokumen ini adalah RENCANA. Tidak ada kode yang diubah sebelum mendapat persetujuan.  
> Silakan review dan beri feedback sebelum eksekusi dimulai.
