# Jurnal PKL

Aplikasi Jurnal PKL adalah aplikasi berbasis web untuk membantu siswa mencatat kegiatan Praktik Kerja Lapangan (PKL) dan memudahkan admin memantau serta memeriksa jurnal siswa.

## Fitur Aplikasi

### Fitur Siswa

- Login menggunakan kode siswa.
- Melihat dashboard dan jurnal pribadi.
- Menambahkan jurnal kegiatan PKL.
- Mengedit dan menghapus jurnal sesuai ketentuan.
- Melihat status persetujuan atau revisi jurnal.
- Melihat catatan revisi dari admin.

### Fitur Admin

- Login menggunakan akun admin.
- Melihat data siswa dan seluruh jurnal.
- Menambahkan, mengedit, mencari, dan menghapus data siswa.
- Menyetujui jurnal siswa.
- Meminta revisi jurnal dengan memberikan catatan.
- Logout dari akun admin.

## Akun Admin

- **Halaman Login:** `/login`
- **Email:** leonyrpl@gmail.com
- **Password:** Dirahasiakan dan dikelola melalui Supabase Auth.

## Teknologi yang Digunakan

- Next.js
- TypeScript
- Tailwind CSS
- Supabase
- Git dan GitHub
- Vercel

## Persyaratan

- Node.js
- npm
- Akun Supabase

## Cara Menjalankan Aplikasi

1. Clone repository:

   ```bash
   git clone https://github.com/leonyrpl-droid/jurnal-pkl.git
   ```

2. Masuk ke folder proyek:

   ```bash
   cd jurnal-pkl
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Buat file `.env.local` di folder utama proyek, kemudian isi dengan konfigurasi Supabase:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=URL_SUPABASE_KAMU
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=KUNCI_PUBLISHABLE_KAMU
   SUPABASE_SECRET_KEY=KUNCI_SECRET_KAMU
   SISWA_SESSION_SECRET=SECRET_SESSION_KAMU
   ```

   Ganti nilai tersebut dengan konfigurasi milik proyek Supabase. Jangan membagikan file `.env.local` ke publik.

5. Jalankan aplikasi:

   ```bash
   npm run dev
   ```

6. Buka browser dan akses:

   http://localhost:3000

## Pemeriksaan Kode

Jalankan perintah berikut:

```bash
npm run lint
npm run build
```

## Deployment

Aplikasi dapat di-deploy menggunakan Vercel dengan menghubungkan repository GitHub dan mengatur environment variables yang diperlukan.

## Repository GitHub

https://github.com/leonyrpl-droid/jurnal-pkl
