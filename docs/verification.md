# Verifikasi

Dilakukan 26 Oktober 2026 pada hasil static export produksi Next.js 16.4.3, diperbarui 26 November 2026 untuk desain foto.

## Pemeriksaan terakhir (26 November 2026)

- `npm run check` (tsc) dan `npm run build` berhasil.
- `npm test`: 2 tes lulus (fakta bisnis dan aset lokal yang dirujuk HTML; 404, URL rusak, metode tidak didukung, HEAD pada berkas ikon).
- `node tests/browser.mjs`: lulus. Enam lebar viewport (1440, 1024, 820, 768, 390, 320), tanpa scroll horizontal, semua gambar termuat, setiap `aria-controls` menunjuk elemen yang ada, tautan `target="_blank"` memakai `rel` lengkap, navigasi ponsel buka/Escape/fokus kembali/pilih tautan, dialog menu dan galeri (panah, klik backdrop, Escape), empat anchor langsung, reduced motion, konten tampil tanpa JavaScript, dan nol exception runtime.
- Kontras teks: 21 pasangan warna diukur pada 1440 dan 390. Setelah `--muted` digelapkan pada pita `#ebe0cf`, semuanya lulus ambang WCAG AA (terendah 4,5:1 untuk teks normal). Tombol 6,77:1 sampai 11,35:1.
- Focus ring: 26 perhentian Tab diperiksa. Semua kontrol mendapat outline 3px. Satu pengecualian: iframe Google Maps, yang indikator fokusnya digambar browser sendiri; akses peta lewat tautan "Buka Google Maps" tepat di bawahnya.
- Target sentuh: tidak ada kontrol di bawah 24x24 px.
- Struktur: satu `h1`, hierarki heading tanpa lompatan, `main`/`header`/`footer`/`nav`, semua `section[aria-labelledby]` menunjuk id yang ada, setiap gambar punya `alt`.
- Screenshot bukti di `docs/ui-review/`: `desktop.png`, `desktop-full.png`, `mobile.png`, `mobile-navigation.png`, `menu-dialog.png`, `gallery-dialog.png`, `no-js.png`.

## Catatan versi sebelumnya

Hasil 26 Oktober 2026 berikut tidak lagi berlaku dan disimpan sebagai riwayat: font Cormorant, tab menu Non-coffee dan tombol End/Home, serta FAQ mahjong yang dapat diperluas — ketiganya tidak ada lagi di halaman. Screenshot lama berada di `artifacts/` dan tidak ikut dipublikasikan.

## Batas

Iframe Google Maps kosong pada tangkapan headless karena tanpa jaringan eksternal; tata letaknya tetap diperiksa. Pengujian perangkat fisik dan Safari belum dilakukan. Tautan kontak memakai tautan resmi di bio; tidak ada pesan yang dikirim untuk pengujian.
