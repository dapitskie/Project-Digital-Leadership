# Verifikasi visual dan motion — 27 Oktober 2026

Penyempurnaan transisi menuju halaman:

- Overlay memakai fade opacity 1→0 selama 0,65 detik; transform overlay tetap none, tanpa pergeseran vertikal.
- Ilustrasi dan teks loader memudar lebih dulu. Hero muncul bersamaan dengan jarak judul 20 px dan foto 12 px, tanpa rotasi atau clip-path reveal.
- Sampling browser pada halaman awal: heading opacity 0/y=20 saat overlay penuh; pada pertengahan crossfade heading opacity sekitar 0,75/y=5 saat overlay opacity sekitar 0,69; saat overlay selesai heading sudah hampir di posisi akhir.
- Reload dari #menu juga memakai crossfade. Tombol Escape mempercepat ke bagian fade dan tidak langsung menyembunyikan overlay.
- Build produksi berhasil; console browser tanpa warning/error.

Perbaikan pemutaran loader pada reload:

- Menghapus flag sessionStorage dan batas anchor/scroll untuk loader. Loader sekarang diputar setiap pemuatan dokumen dengan preferensi motion normal.
- Build produksi dan dua HTTP tests lulus.
- Reload berulang pada tab yang sama menampilkan loader kembali; coffee fill dimulai pada y=48, lalu mencapai y=0 dan overlay akhirnya display none.
- Memilih anchor Menu dalam halaman tidak memutar loader; reload pada URL #menu menampilkan loader kembali.
- Console browser tanpa warning/error. Screenshot tahapan animasi tersimpan lokal di `artifacts/loader-reload.png`.
- Reduced motion tetap melewati loader; belum diuji pada Safari/perangkat fisik.

Pembaruan loader kopi–mahjong dan tipografi elegan:

- Production build dan dua HTTP tests kembali lulus.
- Font heading Instrument Serif 400 terkonfirmasi aktif di browser; italic lokal untuk penekanan.
- Lima lebar layar (320, 390, 768, 1024, 1440): tidak ada overflow horizontal atau clipping pada baris judul.
- Kunjungan pertama: loader grid, coffee fill bermula pada translasi y=48, tiga tile tersedia, uap belum muncul. Setelah timeline selesai, fill kembali y=0, ketiga uap ber-opacity 0,6, tile tersusun pada posisi akhir, overlay display none.
- Tidak ada warning/error console pada preview.
- Reduced motion dan fallback CSS tetap dipertahankan; Safari/perangkat fisik belum diuji.

Verifikasi versi motion sebelumnya:

- Next.js production build, TypeScript, dan static export berhasil.
- Dua HTTP integration tests lulus: konten/aset lokal dan respons server.
- Browser Chromium: Barlow dan IBM Plex Sans aktif; tidak ada gambar rusak atau error/warning console.
- Lebar viewport 320, 390, 768, 1024, 1440 diperiksa setelah perbaikan ukuran heading mobile: tidak ada overflow horizontal.
- Loader kunjungan pertama diamati pada origin localhost: tiga tile memiliki transform animasi; setelah selesai display none dan semua baris hero kembali ke posisi normal. Reload sesi yang sama melewati loader.
- Anchor langsung ke menu tetap membuka konten tanpa loader.
- Transform ribbon dan tiga keping mahjong diamati berubah antara posisi hero dan section mahjong; tidak ada pinning atau perubahan scroll native.
- Navigasi mobile membuka/menutup dan menutup setelah memilih section. Non-coffee dapat dipilih; ArrowRight dari Coffee memilih Non-coffee.
- Dialog foto menu terbuka dan Escape menutupnya.
- Reduced-motion dan fallback tanpa JavaScript diperiksa pada source. Emulasi reduced motion, perangkat fisik, dan Safari belum diuji.

Dokumentasi API yang digunakan: [GSAP matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/), [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/). Cleanup menggunakan matchMedia.revert; tidak ada animasi berulang tanpa henti.
