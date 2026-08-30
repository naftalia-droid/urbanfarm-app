# Urban Farm App

Urban Farm App adalah aplikasi sistem manajemen informasi pertanian perkotaan komprehensif yang dirancang untuk memfasilitasi kolaborasi antara kelompok tani (Poktan), akademisi, manajer, peneliti, dan pengawas pemerintahan (DKPP-BRIDA). Aplikasi ini membantu dalam mengelola, merencanakan, memonitor, dan menganalisis seluruh siklus pertanian mulai dari pendataan lahan hingga perhitungan Harga Pokok Produksi (HPP).

## 🌟 Fitur Utama

Aplikasi ini dibagi menjadi beberapa modul utama yang diakses sesuai dengan hak akses pengguna:

1. **Input Lahan & Sarana:** Pendataan lokasi lahan, aset, dan sarana pertanian yang akan digunakan.
2. **Perencanaan Produksi:** Perencanaan siklus tanam (batch), pemilihan komoditas, dan estimasi waktu panen.
3. **Approval Rencana:** Proses verifikasi dan persetujuan (approval) rencana produksi oleh manajer agar kegiatan dapat dimulai.
4. **Laporan Aktivitas Harian:** Pencatatan log aktivitas harian petani di lapangan seperti penyiraman, pemupukan, dll.
5. **Panen & Treatment:** Pencatatan jumlah hasil panen serta perlakuan (treatment) khusus untuk keperluan riset pertanian.
6. **Biaya, HPP & Dashboard:** Modul finansial untuk mengkalkulasi Biaya Operasional, Harga Pokok Produksi (HPP), serta visualisasi dashboard performa pertanian.

## 🔐 Sistem Login & Role (RBAC)

Aplikasi ini menggunakan Role-Based Access Control di mana setiap pengguna memiliki peran khusus dengan hak akses halaman yang berbeda-beda:

- 🧑‍🌾 **Operasional (Poktan):** Mengakses *Input Lahan & Sarana*, *Laporan Aktivitas Harian*, dan *Panen & Treatment*. (Membutuhkan data Nama Kelompok Tani / Lokasi).
- 📋 **Perencana Akademik (UNESA):** Mengakses *Perencanaan Produksi* dan *Biaya, HPP & Dashboard*.
- 💼 **Manajer Pertanian:** Mengakses *Approval Rencana* dan *Biaya, HPP & Dashboard*.
- 🔬 **Mitra Riset (ITS):** Mengakses *Panen & Treatment*. (Membutuhkan data ID Tim Riset).
- 📈 **Pengawas Dinas / Peneliti (DKPP-BRIDA):** Memiliki akses penuh terhadap analitik di *Biaya, HPP & Dashboard*.

## 🛠 Tech Stack

Proyek ini dibangun menggunakan teknologi modern web development:

- **Framework:** [Next.js](https://nextjs.org/) (Versi 16.3.1)
- **Core Library:** React 19
- **Bahasa Pemrograman:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Ikonografi:** [Lucide React](https://lucide.dev/)

## 🚀 Cara Penggunaan & Instalasi

Ikuti langkah-langkah di bawah ini untuk menjalankan proyek di perangkat lokal Anda.

### Prasyarat
Pastikan Anda telah menginstal **Node.js** (versi 18+) di komputer Anda.

### Langkah Instalasi

1. **Clone repositori** (jika menggunakan git):
   ```bash
   git clone <url-repo-anda>
   cd urbanfarm-app
   ```

2. **Instal dependensi** menggunakan npm, yarn, pnpm, atau bun:
   ```bash
   npm install
   # atau
   yarn install
   # atau
   pnpm install
   ```

3. **Jalankan Development Server:**
   ```bash
   npm run dev
   # atau
   yarn dev
   # atau
   pnpm dev
   ```

4. Buka browser Anda dan akses **[http://localhost:3000](http://localhost:3000)** untuk melihat aplikasi.

### Memulai Penggunaan
- Saat aplikasi terbuka, Anda akan dihadapkan pada halaman login/register simulasi.
- Silakan mendaftar dengan memilih **Role** tertentu untuk melihat bagaimana antarmuka menyesuaikan dengan peran yang Anda pilih.
