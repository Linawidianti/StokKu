# StokKu — Smart Pantry & Medicine Expiration Tracker

Aplikasi manajemen inventaris pribadi untuk memantau stok bahan makanan, obat-obatan, dan produk perawatan rumah tangga berdasarkan tanggal kedaluwarsa. Dilengkapi sistem Auto-Countdown dan metode FEFO (*First Expired, First Out*) untuk membantu pengguna memprioritaskan barang yang harus digunakan lebih dahulu.

## Tech Stack

- **Frontend:** Vue 3, Vue Router, Pinia, TypeScript, Vite
- **Backend / Edge:** Cloudflare Workers, Hono
- **Database:** Cloudflare D1 (SQLite), Drizzle ORM
- **Validation:** Zod, `@hono/zod-validator`
- **Tooling:** pnpm, Wrangler

## Fitur Utama

### Fase 1 — Core Inventory

- **Manajemen Data Barang:** Tambah, lihat, edit, dan hapus barang berdasarkan nama, jumlah stok, kategori, lokasi penyimpanan, dan tanggal kedaluwarsa.
- **Auto-Countdown:** Menghitung sisa hari menuju tanggal kedaluwarsa secara otomatis.
- **Indikator Kedaluwarsa:** Mengelompokkan barang menjadi Aman, Segera Habiskan, dan Kedaluwarsa.
- **FEFO (First Expired, First Out):** Mengurutkan barang berdasarkan tanggal kedaluwarsa terdekat.

### Fase 2 — Dashboard & Stock Management

- **Dashboard Ringkasan:** Menampilkan jumlah barang berdasarkan status kedaluwarsa.
- **Filter Kategori & Lokasi:** Mempermudah pencarian barang.
- **Aksi Cepat Stok:** Memperbarui jumlah stok melalui tombol Terpakai, Habis, dan Buang (Expired).

## Kategori & Lokasi Penyimpanan

- **Kategori:** Makanan/Minuman, Obat-obatan, Skincare/Kosmetik, Bumbu.
- **Lokasi:** Kulkas, Kotak P3K, Lemari.

## Aturan Status Kedaluwarsa

- **Aman:** Lebih dari 14 hari sebelum kedaluwarsa.
- **Segera Habiskan:** 1–14 hari sebelum kedaluwarsa.
- **Kedaluwarsa:** Tanggal kedaluwarsa sudah terlewati.

## Perintah Utama

Perintah akan disesuaikan dengan konfigurasi project setelah setup awal selesai.

## Status Pengembangan

- Fondasi project
- Database dan backend
- Frontend dan integrasi
- Pengujian dan deployment
