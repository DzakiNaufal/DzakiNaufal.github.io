# Dzaki Naufal, portofolio

Situsnya: https://dzakinaufal.github.io/

Pembukanya diagram ER notasi Chen dalam 3D yang bisa ditarik, dan tiap proyek punya demo yang bisa dicoba langsung di halaman.

## Alat

React, TypeScript, Vite, Tailwind CSS v4, Motion, dan Three.js lewat React Three Fiber. GitHub Actions menerbitkannya ke GitHub Pages.

## Menjalankan

```bash
npm install
npm run dev      # pengembangan
npm run build    # hasil untuk GitHub Pages di dist/
```

## Mengubah isi

- Teks, proyek, keahlian, dan kontak: `src/data/portfolio.ts`
- Demo tiap proyek: `src/demos/`
- Diagram ER 3D: `src/components/Diagram.tsx`
- Warna: bagian `:root` di `src/index.css`
