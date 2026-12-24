# StokKu — Smart Pantry & Medicine Expiration Tracker

StokKu adalah aplikasi manajemen inventaris pribadi untuk mencatat dan memantau persediaan barang berdasarkan jumlah stok dan tanggal kedaluwarsa. Aplikasi ini membantu pengguna mengelola bahan makanan, obat-obatan, dan produk perawatan pribadi dengan fitur Auto-Countdown serta metode FEFO (*First Expired, First Out*) untuk memprioritaskan barang yang harus digunakan lebih dahulu.

## Tech Stack

- **Frontend:** Vue 3, Vue Router, Pinia, TypeScript, Vite
- **Backend:** Cloudflare Workers, Hono
- **Database:** Cloudflare D1 (SQLite), Drizzle ORM
- **Validation:** Zod, `@hono/zod-validator`
- **Tooling:** pnpm, Wrangler

## Fitur Utama

- **Manajemen Data Barang:** Menambah, melihat, mengedit, dan menghapus barang berdasarkan nama, jumlah stok, kategori, lokasi penyimpanan, dan tanggal kedaluwarsa.
- **Auto-Countdown:** Menghitung sisa hari menuju tanggal kedaluwarsa secara otomatis.
- **Indikator Kedaluwarsa:** Mengelompokkan barang menjadi Aman, Segera Habiskan, dan Kedaluwarsa.
- **FEFO (*First Expired, First Out*):** Memprioritaskan barang dengan tanggal kedaluwarsa paling dekat.
- **Dashboard Ringkasan:** Menampilkan informasi jumlah dan status persediaan barang.
- **Filter Barang:** Memudahkan pencarian berdasarkan kategori dan lokasi penyimpanan.
- **Manajemen Stok:** Memperbarui jumlah barang melalui aksi Terpakai, Habis, dan Buang.