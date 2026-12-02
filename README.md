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

Build menghasilkan direktori `out/`. `npm start` menyajikan hasil build di http://127.0.0.1:3000. Karena ini landing page, static export Next.js cukup untuk hosting statis. Source tetap bisa dikembangkan sebagai proyek Next.js biasa.

## Isi dan interaksi

- Header lengket: wordmark 118, navigasi Ruang / Menu / Komunitas / Lokasi, tombol Kunjungi, dan tombol navigasi ponsel. Panel ponsel ditutup dengan Escape dan fokus kembali ke tombolnya. Skip link tersedia.
- Hero dua kolom: judul tiga baris, dua tombol (Cek lokasi sebagai tombol utama, Lihat menu sebagai tombol garis), dan rail tiga sel Hari / Jam / Kawasan. Visualnya dua foto — `baru2.jpeg` (barista di balik bar) sebagai foto utama bersudut arch, dan `baru1.jpeg` (grinder) sebagai foto kecil yang menumpuk di kiri bawah.
- Strip hijau berisi empat fakta pendek dengan pemisah belah ketupat: kopi di lantai bawah, meja mahjong di atas, sejak 2015, Siwalankerto 118.
- Bagian ruang: foto `space-05.webp`, tiga fitur dengan ikon garis `coffee`, `music`, dan `pin` dari `src/components/icons.tsx`, lalu tautan rute ke Google Maps.
- Menu tiga kategori (Coffee, Matcha, Toast & bites) sebagai kartu statis: label, satu baris judul, dan daftar item tanpa harga. Tombol "Lihat papan menu" membuka dialog berisi dua foto papan menu (`aset7.jpeg`, `aset9.jpeg`) yang dapat dibuka pada ukuran penuh, plus catatan bahwa foto hanya referensi. Escape atau klik di luar dialog menutupnya.
- Komunitas: poster "Mahjong playroom" (`baru.jpeg`) dan foto meja (`baru8.jpeg`) di samping teks, catatan kartu mahasiswa, tautan tanya jadwal bermain dan Instagram.
- Galeri lima foto dalam grid enam kolom: dua petak lebar dan tiga petak sedang. Klik membuka dialog dengan tombol sebelumnya/berikutnya, titik pemilih, panah kiri/kanan, Escape, dan klik backdrop.
- Kunjungi: peta Google, foto etalase (`baru7.jpeg`), alamat, jam Senin–Sabtu 10.00–22.00 WIB, tautan Google Maps dan kontak, serta catatan bahwa jam Minggu dan hari libur mengikuti pengumuman di Instagram.
- Layout ponsel/tablet/desktop pada breakpoint 1080, 820, dan 560 px, termasuk pengaturan reduced motion.
- Section muncul sekali saat scroll dan parallax desktop; scroll tetap native.
- Metadata judul, deskripsi, Open Graph, bahasa Indonesia, dan favicon; `robots` disetel `noindex`.

Edit informasi cafe dan kategori menu di `src/lib/cafe.ts`. Konten utama di `src/app/page.tsx`, tampilan di `src/app/globals.css`. Catatan riset, sumber, dan hal yang perlu dikonfirmasi ada di `docs/research.md`; aset dicatat di `docs/assets.md`.

Motion halaman diatur melalui `src/components/site-motion.tsx` memakai GSAP yang sudah terpasang; transisi interaksi memakai CSS di `src/app/globals.css`. Parallax hanya aktif pada lebar ≥821 px dengan pointer presisi. Mengaktifkan reduced motion langsung menghapus transform dan reveal, termasuk konten di luar layar. Font Instrument Serif regular/italic, DM Sans, dan Bagel Fat One dimuat lokal melalui `next/font/local`. Konten tetap dirender server dan terlihat tanpa JavaScript. Dasar palet dan tipografi dicatat di `docs/visual-research.md`; hasil motion terbaru ada di `docs/motion-verification.md`.

Halaman memudar masuk 1 detik setiap pembukaan/reload dokumen. Efek ini murni CSS sehingga tetap ringan, dan otomatis dilewati saat reduced motion aktif.

Pengujian browser tanpa dependensi tambahan: jalankan preview produksi di port 3118, jalankan Chromium/Edge dengan `--remote-debugging-port=9222`, lalu `node tests/browser.mjs`.

## Catatan untuk peluncuran klien

Jam Senin–Sabtu 10.00–22.00, konsep lantai kopi/mahjong, dan tahun 2015 berasal dari bio Instagram resmi yang dibaca 26 Oktober 2026. Jadwal hari Minggu belum dikonfirmasi; halaman hanya menulis bahwa jam Minggu dan hari libur mengikuti pengumuman terbaru di Instagram. Papan menu di dialog menjadi referensi, bukan jaminan harga atau stok terkini; kartu menu tidak mencantumkan harga.

Set foto sekarang terdiri dari foto listing publik FoodMo (`space-02.webp`–`space-06.webp`) dan set baru `baru.jpeg` serta `baru1.jpeg`–`baru8.jpeg` yang ditambahkan 26 November 2026: barista, grinder, meja mahjong, etalase, dan poster Mahjong playroom. Satu petak galeri memakai `public/images/cc0/latte.webp`. Beberapa foto mahjong pada set baru membawa tanda AI pada berkas sumbernya, jadi jangan dipakai sebagai dokumentasi peristiwa nyata. Tanggal pemotretan dan hak lisensi tidak dicantumkan sumbernya.

Konfirmasi hak penggunaan foto dengan klien atau ganti dengan foto resmi milik klien sebelum publikasi terbuka. `metadataBase` di `layout.tsx` masih menunjuk `one-eighteenth-coffee-siwalankerto.rosylemur258.chatgpt.site` dan `robots` disetel `noindex, nofollow`; untuk domain resmi, perbarui `metadataBase`, canonical, dan pengaturan robots.
# Project-Digital-Leadership
