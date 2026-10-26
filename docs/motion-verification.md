# Verifikasi visual dan motion — 27 Oktober 2026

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
