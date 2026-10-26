# Verifikasi

Dilakukan 26 Oktober 2026 pada hasil static export produksi Next.js 16.4.3.

- Build produksi dan TypeScript berhasil.
- HTTP test: halaman utama, seluruh aset yang dirujuk HTML, rel tautan eksternal, 404, URL rusak, metode tidak didukung, dan HEAD.
- Browser: font DM Sans/Cormorant lokal berhasil dimuat; tidak ada gambar rusak.
- Ukuran viewport 320, 390, 768, 1024, 1440 piksel diuji. Lebar konten sama dengan lebar viewport tanpa scrollbar horizontal. Scrollbar vertikal desktop mengurangi lebar area konten sebesar 15 piksel.
- Navigasi ponsel dapat dibuka dan ditutup; memilih section menutup navigasi.
- Menu Non-coffee menampilkan Matcha. Tombol End memilih makanan; Home kembali ke kopi.
- Dialog referensi menu dan galeri dapat dibuka, gambar dimuat, dan ditutup. Escape menutup dialog menu.
- FAQ mahjong dapat diperluas.
- Seluruh halaman diperiksa secara visual. Screenshot tersimpan lokal di `artifacts/desktop.png`, `artifacts/mobile.png`, dan `artifacts/full-page.png` (tidak ikut dipublikasikan).

Preview diuji menggunakan browser Chromium bawaan aplikasi. Pengujian perangkat fisik dan Safari belum dilakukan. Tautan kontak memakai tautan resmi di bio; tidak ada pesan yang dikirim untuk pengujian.
