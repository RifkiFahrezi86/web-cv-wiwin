# Website CV Wiwin Ashari

Website CV satu halaman berbasis React dan Vite, lengkap dengan galeri serta pratinjau dokumen asli.

## Menjalankan Lokal

Pastikan Node.js sudah terpasang, lalu jalankan:

```bash
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite, biasanya `http://localhost:5173`.

## Build Produksi

```bash
npm run build
npm run preview
```

Hasil build produksi berada di folder `dist`.

## Deploy ke Vercel

1. Push folder proyek ini ke repositori GitHub.
2. Impor repositori tersebut melalui dashboard Vercel.
3. Pilih framework preset `Vite` jika tidak terdeteksi otomatis.
4. Gunakan build command `npm run build` dan output directory `dist`.
5. Jalankan deployment.

Tidak diperlukan konfigurasi tambahan karena seluruh aset publik sudah berada di `public/assets`.

## Struktur

- `index.html`: metadata dan entry point aplikasi.
- `src/main.jsx`: bootstrap React.
- `src/App.jsx`: komponen, data, dan seluruh interaksi halaman.
- `src/styles.css`: tampilan responsif dan tema safety industrial.
- `public/assets/images`: foto profil dan favicon.
- `public/assets/documents`: CV PDF dan seluruh dokumen pendukung.

## Catatan Data

CV utama menggunakan `public/assets/documents/cv-wiwin-ashari.pdf` dengan 11 halaman. Tanggal mulai bekerja di PT Huayue Nickel Cobalt belum tercantum pada sumber, sehingga website hanya menampilkan status `Sekarang`. Dokumen administratif memuat data pribadi dan harus digunakan secara bertanggung jawab.
