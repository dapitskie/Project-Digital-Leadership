# Verifikasi motion — kondisi 26 November 2026

Bagian ini menggantikan catatan desain sebelumnya. Efek yang dijelaskan adalah isi `src/components/site-motion.tsx` saat ini; hasil pemeriksaan lama tetap disimpan di bawah dan ditandai sudah tidak berlaku.

## Selector dan efek yang berjalan

Semua reveal didaftarkan lewat `gsap.matchMedia()` pada `(prefers-reduced-motion: no-preference)`. Satu pola untuk seluruh elemen: `y: 30 → 0`, `opacity: 0 → 1`, durasi 0,8 detik, `power3.out`, `ScrollTrigger` dengan `start: "top 91%"` dan `once: true`. Elemen yang posisi atasnya sudah kurang dari 92% tinggi viewport saat komponen dipasang dilewati (`el.getBoundingClientRect().top < innerHeight * 0.92`), jadi konten yang sudah terlihat tidak berkedip.

| Selector reveal | Efek |
| --- | --- |
| `.section-intro`, `.space-photo`, `.space-features`, `.menu-card`, `.mahjong-board`, `.student-note`, `.gallery-item`, `.map-frame`, `.visit-details` | Naik 30px + fade, sekali per elemen |

Parallax hanya didaftarkan bila `matchMedia("(min-width: 821px) and (pointer: fine)")` cocok:

| Selector parallax | Efek |
| --- | --- |
| `.hero-photo img` | `fromTo` `yPercent -5 → 5` dengan `scale: 1.1`, `ease: "none"`, scrub 0,8, trigger `.hero` dari `top top` ke `bottom top` |
| `.hero-detail` | `y: -30`, scrub 1, trigger `.hero` yang sama |
| `.club-strip .container` | `xPercent: -5`, scrub 1,2, trigger `.club-strip` |

Cleanup memakai `media.revert()`. Tidak ada pinning, scroll hijacking, atau animasi berulang tanpa henti.

## Motion non-GSAP di CSS

- `body` memudar masuk lewat `@keyframes page-fade` selama 1 detik (`animation: page-fade 1s ease backwards`).
- Hover hanya di `@media (hover: hover) and (pointer: fine)`: tombol bergeser `translateY(-2px)`, kartu menu `-3px` dengan bayangan, foto kartu menu dan galeri `scale(1.035)`.
- `@media (prefers-reduced-motion: reduce)` mematikan `scroll-behavior`, seluruh `animation`, dan seluruh `transition`.

## Cakupan `tests/browser.mjs` untuk UI ini

Berkas tes ditulis ulang terhadap antarmuka sekarang dan dilaporkan lulus. Daftar berikut dibaca langsung dari `tests/browser.mjs`; dokumen ini tidak menjalankan ulang tes maupun build.

- Struktur: 22 selector wajib, dari `.site-header` dan `.wordmark` sampai `.gallery-dialog`, `#location`, dan `.site-footer`.
- Enam lebar (1440, 1024, 820, 768, 390, 320): tidak ada overflow pada `documentElement` maupun `body`, semua gambar `naturalWidth > 0`, `aria-controls` tidak menggantung, semua `target="_blank"` memakai `rel="noopener noreferrer"`, minimal lima section ber-`id`.
- Navigasi ponsel: `aria-expanded` benar, panel tampil, minimal empat tautan, Escape menutup dan mengembalikan fokus, memilih tautan menutup panel dan mengubah hash.
- Dialog menu dan galeri: terbuka, konten dirender, gambar galeri termuat, panah mengubah gambar, Escape menutup, klik backdrop menutup.
- Empat anchor langsung (`#menu`, `#space`, `#community`, `#location`) mendarat di bawah header lengket.
- Reduced motion dari paint pertama dan yang diaktifkan di tengah sesi: `scroll-behavior: auto`, tidak ada inline style GSAP tersisa, `document.getAnimations().length === 0`, tidak ada section yang mengecil di bawah 120px.
- Tanpa JavaScript: `.hero-copy` dan `h1` tetap `opacity: 1` dan terlihat, tinggi dokumen di atas 1500px.
- Nol exception runtime sepanjang sesi.

---

# Catatan versi sebelumnya — tidak lagi berlaku

Entri berikut dipertahankan sebagai riwayat. Semuanya menggambarkan desain sebelum 26 November 2026.

## Verifikasi loader — 10 November 2026 (digantikan)

- Loader memainkan rangkaian sekitar 4 detik: outline cangkir tergambar, kopi terisi, tiga uap bergantian, logo per karakter, garis durasi, lalu layar tersapu ke atas.
- Timer aset minimum 1,1 detik dan skip lewat klik/ketik dihapus; intro diputar setiap reload termasuk dari anchor, dengan skip hanya lewat tombol "Lewati intro", Escape, atau Tab.
- Regression check sempat gagal karena loader tidak terlihat setelah 2 detik; setelah perbaikan `tests/browser.mjs` lulus pada lima lebar viewport. Build produksi berhasil; desktop 1440 × 1000 dan mobile 390 × 844 diperiksa, tanpa overflow horizontal.

**Status:** komponen loader sudah dihapus dan tidak ada di `src/`.

## Penyempurnaan animasi — 10 November 2026 (sebagian digantikan)

- Hero: judul muncul per baris, foto terbuka dengan mask, detail masuk bertahap. Parallax foto dan rotasi ringan foto kopi hanya pada desktop >900 px dengan pointer presisi.
- Section muncul sekali saat scroll; galeri dan tile mahjong masuk bertahap. Pergantian kategori menu, navigasi mobile, dan dialog mendapat transisi CSS.
- `node tests/browser.mjs` lulus pada lima lebar viewport dengan cakupan navigasi mobile, keyboard tab, dialog, direct anchor, reduced motion, tanpa JavaScript.
- Mengaktifkan reduced motion saat halaman terbuka menghapus transform/opacity reveal, termasuk konten offscreen.

**Status:** prinsipnya masih berlaku — reveal sekali per section, parallax desktop saja, reduced motion menghapus transform. Yang berubah: ambang parallax kini 821px (bukan 900px); animasi judul per baris, mask foto, rotasi foto kopi, dan tile mahjong bertahap tidak ada lagi; kategori menu sekarang tiga kartu statis tanpa kontrol yang perlu dipilih.

## Verifikasi visual dan motion — 27 Oktober 2026 (digantikan)

- Overlay transisi halaman memakai fade opacity 1→0 selama 0,65 detik; hero muncul bersamaan dengan jarak judul 20px dan foto 12px.
- Reload dari `#menu` memakai crossfade; Escape mempercepat ke bagian fade. Loader diputar setiap pemuatan dokumen, sedangkan anchor dalam halaman tidak memutarnya.
- Font heading Instrument Serif 400 terkonfirmasi aktif; Barlow dan IBM Plex Sans aktif pada versi sebelumnya.
- Lima lebar layar tanpa overflow horizontal. Navigasi mobile membuka/menutup dan menutup setelah memilih section; ArrowRight dari Coffee memilih Non-coffee.
- Transform ribbon dan tiga keping mahjong diamati berubah antara posisi hero dan section mahjong.

**Status:** overlay, loader, crossfade, dan animasi keping mahjong tidak ada lagi di kode. Yang tersisa hanya prinsip: tanpa pinning, scroll tetap native, reduced motion dihormati. Angka dan selector di atas tidak boleh dipakai sebagai acuan pengujian sekarang.

Dokumentasi API yang digunakan: [GSAP matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/), [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/). Cleanup menggunakan `matchMedia.revert`; tidak ada animasi berulang tanpa henti.
