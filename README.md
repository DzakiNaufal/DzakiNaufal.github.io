# Dzaki Naufal, portofolio

Situsnya: https://dzakinaufal.github.io/

Pembukanya adegan 3D tiga lapisan aplikasi (basis data, API, tampilan), lalu proyek dan skema data yang query-nya menampilkan hasil.

## Alat

React, TypeScript, Vite, Tailwind CSS v4, Motion, Three.js lewat React Three Fiber, dan Lucide. GitHub Actions menerbitkannya ke GitHub Pages.

## Menjalankan

```bash
npm install
npm run dev      # pengembangan
npm run build    # hasil untuk GitHub Pages di dist/
```

## Mengubah isi

- Teks, proyek, keahlian, dan kontak: `src/data/portfolio.ts`
- Adegan 3D: `src/components/Scene.tsx`
- Skema data: `src/components/Schema.tsx`
- Gambar pratinjau saat tautan dibagikan: `public/pratinjau.png` (1200×630)
- Warna: bagian `:root` di `src/index.css`
