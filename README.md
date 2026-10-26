# 118th Coffee

Landing page responsif untuk **One Eighteenth Coffee Mahjong**, Siwalankerto, Surabaya. Dibangun dengan **Next.js 16 App Router, React 19, TypeScript, dan CSS**. Font dan foto disimpan lokal; tidak memerlukan API key.

## Jalankan

```powershell
npm install
npm run dev
```

Buka http://127.0.0.1:3000.

## Build & pemeriksaan

```powershell
npm run build
npm run check
npm test
npm start
```

Build menghasilkan direktori `out/`. `npm start` menyajikan hasil build di http://127.0.0.1:3000. Karena ini landing page, static export Next.js cukup untuk hosting statis, termasuk Sites. Source tetap bisa dikembangkan sebagai proyek Next.js biasa.

## Isi dan interaksi

- Navigasi ponsel, anchor section, dan skip link.
- Menu tiga kategori, mendukung keyboard panah/Home/End.
- Referensi foto menu dalam dialog; Escape untuk menutup.
- Galeri dengan foto yang bisa diperbesar.
- FAQ, Google Maps, Instagram, dan kontak resmi dari bio Instagram.
- Layout ponsel/tablet/desktop serta pengaturan reduced motion.
- GSAP + ScrollTrigger: loader cangkir kopi terisi, uap naik, dan tiga keping mahjong tersusun pada setiap pemuatan ulang halaman; intro hero, reveal section, ribbon mengikuti scroll, dan animasi keping mahjong. Parallax foto hanya untuk desktop; tidak ada scroll hijacking.
- Metadata judul, deskripsi, Open Graph, bahasa Indonesia, dan favicon.

Edit informasi cafe dan kategori menu di `src/lib/cafe.ts`. Konten utama di `src/app/page.tsx`, tampilan di `src/app/globals.css`. Catatan riset, sumber, dan hal yang perlu dikonfirmasi ada di `docs/research.md`; aset dicatat di `docs/assets.md`.

Motion diatur di `src/components/site-motion.tsx`; font Instrument Serif regular/italic dan IBM Plex Sans dimuat lokal melalui `next/font/local`. Dasar palet dan tipografi dicatat di `docs/visual-research.md`. Loader berdurasi sekitar 2,3 detik, memakai crossfade menuju hero dengan gerak pendek, dan muncul pada setiap pemuatan halaman, termasuk reload pada posisi scroll atau URL anchor. Navigasi anchor dalam halaman tidak memutar ulang loader. Loader dapat dilewati dengan klik/keyboard, dinonaktifkan oleh reduced motion, serta mempunyai CSS fallback 3 detik bila JavaScript gagal. Konten utama tetap dirender server.

## Catatan untuk peluncuran klien

Jam Senin–Sabtu 10.00–22.00, konsep lantai kopi/mahjong, dan tahun 2015 berasal dari bio Instagram resmi yang dibaca 26 Oktober 2026. Jadwal hari Minggu belum dikonfirmasi. Foto menu dari listing publik menjadi referensi, bukan jaminan harga atau stok terkini; halaman tidak mengklaim harga terbaru.

Foto tempat/sajian berasal dari listing publik cafe di FoodMo. Konfirmasi hak penggunaan dengan klien atau ganti dengan foto resmi milik klien sebelum publikasi terbuka. Preview Sites bersifat privat dan metadata `robots` diatur `noindex`; untuk domain resmi, perbarui `metadataBase`, canonical, dan pengaturan robots di `layout.tsx`.
