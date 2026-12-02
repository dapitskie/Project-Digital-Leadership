# Riset warna dan tipografi 118th Coffee

Pemeriksaan: 27 Oktober 2026. Token dan tipografi diperbarui 26 November 2026, setelah antarmuka diarahkan ke foto asli. Tujuan: mencatat dasar visual yang benar-benar dipakai halaman, bukan usulan yang belum diterapkan.

## Bukti dan batas kepastian

- Identitas usaha menggabungkan kopi dan mahjong. Bio [Instagram resmi @118coffeeclub](https://www.instagram.com/118coffeeclub/) diamati langsung pada 26 Oktober, sebagaimana dicatat di `research.md`; pengambilan ulang lewat web pada 27 Oktober gagal.
- Foto interior `public/images/space-05.webp` diperiksa langsung: dinding dan bata putih hangat, meja/lantai kayu, bantalan kursi burgundi. Bukti material tempat, bukan panduan merek. Sumbernya [galeri listing FoodMo](https://www.foodmo.id/tempat-makan/one-eighteenth-coffee); fotografer dan tanggal foto belum terverifikasi. Foto menu `space-02.webp` dari sumber yang sama memakai sans-serif tebal untuk judul menu dan wordmark tulisan tangan, tanpa font yang teridentifikasi.
- Poster "Mahjong playroom" (`public/baru.jpeg`) memakai hijau tua dengan keping mahjong bertaburan; teks utamanya serif tipis, teks kecilnya sans-serif. Poster adalah materi yang dipasang cafe, bukan bukti warna atau font merek resmi.
- Tidak ditemukan panduan brand dengan kode warna atau spesifikasi font resmi. Seluruh hex dan font di bawah adalah keputusan desain yang diambil dari `src/app/globals.css` dan `src/app/layout.tsx`.

## Token warna

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `--cream` | `#f4efe6` | Latar body dan dialog, teks di atas hijau |
| `--paper` | `#faf8f5` | Latar section Menu, bingkai foto, teks tombol utama |
| `--green` | `#1f5e34` | Heading, tombol utama, wordmark, ikon garis, Community dan footer |
| `--green-dark` | `#164727` | Hover tombol, latar bingkai poster dan foto mahjong |
| `--blue` | `#29499e` | Dideklarasikan di `:root` tetapi belum dirujuk aturan mana pun; `--focus` memakai nilai yang sama secara literal |
| `--wood` | `#9e7b56` | Pemisah daftar menu dan titik galeri, bukan warna teks |
| `--ink` | `#383634` | Teks utama dan warna garis `--line` |
| `--muted` | `#6f6a63` | Teks sekunder dan keterangan |

`--line`, `--line-mid`, dan `--line-soft` dideklarasikan terpisah dengan nilai `#383634`, `#3836344d`, dan `#3836342e`. Section Visit memakai latar tambahan `#ebe0cf` di luar token.

Rasio sRGB yang dihitung untuk pasangan teks utama: ink pada cream 10,51:1; green pada cream 6,77:1; cream pada green 6,77:1; muted pada cream 4,68:1; muted pada paper 5,06:1. Kelimanya melewati ambang 4,5:1 untuk teks biasa pada [WCAG 2.2 SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). Ini memvalidasi pasangan warna tersebut, bukan audit aksesibilitas seluruh situs; `--muted` di atas latar Visit `#ebe0cf` hanya 4,11:1.

## Radius dan jarak

`--r-sm: 12px` untuk foto papan menu di dialog; `--r-md: 18px` untuk foto kecil hero, petak galeri, dan foto etalase; `--r-lg: 22px` untuk foto space, kartu menu, poster/meja mahjong, peta, dan dialog; `--r-pill: 999px` untuk tombol, label kategori, dan keterangan foto. Satu radius asimetris, `--r-arch: 92px 20px 92px 20px`, hanya dipakai foto hero dan petak galeri pertama; di bawah 560px foto hero memakai nilai literal `60px 16px 60px 16px`.

Jarak vertikal section memakai `--pad-section: clamp(76px, 7.4vw, 112px)`, turun ke 68px di bawah 560px. Lebar konten `min(1280px, calc(100% - 96px))`, menyempit bertahap pada breakpoint 1080, 820, dan 560px.

## Tipografi

Tiga font dimuat lokal lewat `next/font/local`, tanpa permintaan jaringan saat runtime.

| Font | Berkas | Peran |
| --- | --- | --- |
| Instrument Serif | `instrument-serif.woff2`, `instrument-serif-italic.woff2` | `--font-display`: h1, h2, frasa club strip, judul kartu menu, judul fitur space, alamat/jam di Visit, nama section di footer. Berkas italic dimuat tetapi tidak dipakai aturan CSS mana pun. |
| DM Sans 400/500 | `dm-sans-regular.ttf`, `dm-sans-medium.ttf` | `--font-sans`: isi, navigasi, tombol, label |
| Bagel Fat One | `bagel-fat-one.woff2` | `--font-logo`: angka 118 pada wordmark dan footer, label KTM |

Heading memakai bobot 400, sentence case, `letter-spacing: -.035em`, `line-height: .98`. h2 `clamp(46px, 5.4vw, 76px)`, hero `clamp(56px, 6.3vw, 94px)`. Teks isi DM Sans 16px/1.65, label dan keterangan 11–14px. Fallback: Georgia untuk display, Arial untuk sans, Arial Black untuk logo. File Barlow, IBM Plex Sans, Cormorant, dan Caveat masih ada di `public/fonts/` beserta `OFL-*.txt`, tetapi tidak dimuat halaman. Font tidak boleh disebut logo resmi atau identitas asli 118th.

## Keputusan layout

- **Hero:** dua kolom; judul tiga baris di kiri dengan rail tiga sel (Status / Jam / Kawasan), dua foto di kanan. Foto utama `baru2.jpeg` memakai `--r-arch`, foto kecil `baru1.jpeg` menumpuk di kiri bawah dengan bingkai cream.
- **Navigasi:** urutan mengikuti halaman — Space, Menu, Community, Location — ditambah tombol Visit us. Di bawah 820px diganti tombol menu dan panel yang ditutup dengan Escape.
- **The space:** foto `space-05.webp` dan tiga baris fitur dengan ikon garis SVG (`coffee`, `music`, `pin`) di dalam lingkaran bergaris hijau.
- **Menu:** latar `--paper`, tiga kartu bersudut `--r-lg` dengan label pill, lalu satu dialog papan menu.
- **Community:** latar `--green` dengan satu tekstur titik halus (`radial-gradient`, opasitas 0,07), teks cream, poster `baru.jpeg` dan foto meja `baru8.jpeg`, catatan mahasiswa dengan label KTM `#f1c84a` diputar -7°.
- **Galeri:** grid enam kolom; dua petak lebar (3 kolom), tiga sedang (2 kolom), satu penutup penuh (6 kolom), berisi `baru4.jpeg`, `images/cc0/latte.webp`, `baru3.jpeg`, `images/space-06.webp`, `baru5.jpeg`, `baru6.jpeg`.
- **Visit:** latar `#ebe0cf`; peta di kiri, foto etalase `baru7.jpeg` di atas alamat di kanan.
- **Ikon:** seluruh ikon antarmuka adalah SVG garis 24×24 dengan `stroke-width: 1.5` di `src/components/icons.tsx`; tidak ada ikon dari font atau gambar.

## Implikasi motion

Reveal section memakai satu pola: elemen naik 30px sambil memudar, diputar sekali saat masuk viewport. Parallax dibatasi pada desktop ≥821px dengan pointer presisi, sehingga ponsel tidak menerima transform tambahan. Tidak ada pinning, scroll hijacking, atau loop dekoratif. Reduced motion menghapus seluruh reveal lewat `gsap.matchMedia()` dan mematikan transisi CSS. Tidak ada bukti bahwa cafe mempunyai motion guideline resmi. Rincian dan hasil pemeriksaan ada di `motion-verification.md`.
