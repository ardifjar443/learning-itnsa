# ITNSA Training Hub — React + Vite

Website statis untuk pembelajaran dan persiapan LKS SMK bidang IT Network Systems Administration.

## Stack
- React + JSX (tanpa TypeScript)
- Vite
- Tailwind CSS v4 (Vite plugin)
- React Router
- Lucide React
- LocalStorage untuk progres checklist

## Menjalankan lokal
Pastikan Node.js versi LTS sudah terpasang.

```bash
npm install
npm run dev
```

Buka URL lokal yang ditampilkan Vite (biasanya http://localhost:5173).

## Build
```bash
npm run build
npm run preview
```

## Deploy GitHub Pages
1. Buat repository bernama `itsna-training-hub`.
2. Pastikan `base` pada `vite.config.js` sama dengan nama repository:
   `base: '/itsna-training-hub/'`
3. Push seluruh source code ke branch `main`.
4. Buka Settings → Pages.
5. Pilih GitHub Actions atau Deploy from a branch sesuai workflow yang disiapkan.
6. Untuk cara branch sederhana, jalankan `npm run build`, lalu publish folder `dist` menggunakan GitHub Pages workflow.

### Deploy otomatis dengan gh-pages
Tambahkan remote GitHub, lalu jalankan:
```bash
npm run deploy
```
Perintah ini membangun website dan mem-publish folder `dist` ke branch `gh-pages`. Pilih branch `gh-pages` dan folder `/ (root)` pada Settings → Pages.

## Struktur project
```text
src/
├── components/
│   ├── Layout.jsx
│   ├── ProgressTracker.jsx
│   ├── RoadmapCard.jsx
│   └── SectionHeading.jsx
├── data/
│   └── roadmap.js
├── pages/
│   ├── Home.jsx
│   └── Roadmap.jsx
├── App.jsx
├── main.jsx
└── styles.css
```

## Menambah materi di masa depan
- Tambahkan konten roadmap di `src/data/roadmap.js`.
- Buat halaman baru di `src/pages/`, misalnya `Linux.jsx` atau `Network.jsx`.
- Buat komponen yang bisa dipakai ulang di `src/components/`.
- Daftarkan route baru di `src/App.jsx`.

## Catatan
- Checklist progres tersimpan di browser/perangkat masing-masing dan belum sinkron antar perangkat.
- Jadwal Mei 2027 adalah target persiapan, bukan tanggal resmi lomba.
- Font Google dimuat secara online; fallback system font digunakan jika tidak tersedia.
