# Perbaikan UI/UX 118th Coffee

## Arah dan batas
Permintaan: UI/UX lebih rapi, khas One Eighteenth Coffee Siwalankerto, bukan template generik. Ini penyempurnaan sistem yang ada, bukan penggantian merek. Pilihan lead: mempertahankan Instrument Serif + IBM Plex Sans dan warna porcelain #F7F6F2, burgundy #7A2E3A, ink #242321, stone #E6E1D8, muted #665F57. Foto tempat/sajian tetap asli dari aset yang tersedia; hak publikasi perlu persetujuan klien. Tidak membuat foto AI yang menyamar sebagai cafe.

Alternatif: menambah animasi/dekorasi tidak memperbaiki keterbacaan atau akses lokasi; rebranding menyeluruh tidak diminta. Pilihan: hilangkan hambatan, tenangkan komposisi, gunakan foto interior dan kopi sebagai ciri tempat.

## Target visual
- Header tenang, navigasi terbaca, label tujuan jelas.
- Hero dua kolom: headline dua baris di kiri, interior dengan detail kopi di kanan. Mobile bertumpuk tanpa teks mikro; alamat dan jam tersedia sebelum perlu menggulir jauh.
- Menu tab Kopi / Non-kopi / Makanan, daftar tanpa nomor/bintang dekoratif. Foto menu minuman tetap berlabel referensi, bukan harga terkini.
- Cerita ringkas; mahjong tetap khas dengan ilustrasi yang ada tanpa slogan berulang.
- Galeri dan lokasi lebih jelas; FAQ native tetap dipertahankan.
- Konten langsung terlihat tanpa loader atau reveal yang menyembunyikan konten. Gerak hanya feedback singkat, reduced motion didukung.

## Implementasi
1. Tes browser tanpa dependensi: reproduksi loader; lima lebar, panel ARIA, keyboard tab, Escape/focus nav, dialog, FAQ, anchor, no-JS.
2. Rapikan markup page, nav, menu, galeri dan salinan data; pertahankan URL/klaim bisnis yang tersedia. Tidak mengarang harga, jadwal Minggu, nomor atau reservasi.
3. Konsolidasikan CSS lama dan override menjadi aturan responsif tunggal; kontrol minimum 44px, teks fungsional 12–16px, fokus kontras, dialog close tetap terlihat.
4. Build produksi, typecheck, tes server dan browser. Simpan screenshot desktop/mobile dan receipt hash sumber.

## Bukti awal dan batas
Baseline mobile tersimpan di before/mobile.png. Baseline desktop menangkap loader yang menutup konten; tidak dipakai sebagai bukti layout desktop penuh. Tes browser gagal sesuai harapan: Useful content must not wait behind a decorative loader. Referensi Uizze berbayar tidak terhubung; keputusan berangkat dari foto cafe, riset lokal dan sistem yang tersedia, bukan klaim referensi eksternal baru.

## Penutupan — 26 November 2026

Ditambahkan setelah antarmuka dirombak ke arah foto asli. Bagian di atas tidak diubah dan tetap berlaku sebagai riwayat review.

**Terpenuhi.** Header tenang dengan urutan nav mengikuti halaman (Space, Menu, Community, Location) plus tombol Visit us; di bawah 820px diganti tombol menu dan panel yang ditutup dengan Escape. Hero tetap dua kolom dengan rail Status / Jam / Kawasan, meski headline kini tiga baris dan alamat jalan lengkap baru muncul di bagian Visit. Menu tanpa nomor atau bintang dekoratif, papan menu berlabel referensi dan tanpa harga. Galeri menjadi grid enam kolom dengan dialog panah/titik; bagian Visit mendapat foto etalase dan peta. Loader dihapus — halaman hanya memudar 1 detik lewat CSS, dan reveal GSAP melewati elemen yang sudah terlihat saat komponen dipasang. Kontrol 44–46px dengan outline fokus 3px `#29499e`, kecuali titik galeri 30px dan panah lightbox 38px di bawah 560px. `tests/browser.mjs` memeriksa enam lebar, overflow, gambar, navigasi ponsel, dua dialog, anchor langsung, reduced motion, tanpa JavaScript, dan exception runtime.

**Digantikan arah foto asli.** Ilustrasi hero dan Community diganti foto: maskot cangkir, polaroid yang diputar, dan keping mahjong SVG tidak lagi dipakai; yang tampil `baru.jpeg`, `baru8.jpeg`, `baru2.jpeg`, dan `baru1.jpeg`. Ikon emoji pada tiga fitur space diganti ikon garis `coffee`, `music`, `pin` di `src/components/icons.tsx`. Tab menu Kopi / Non-kopi / Makanan diganti tiga kartu statis Coffee / Matcha / Toast & bites, tanpa navigasi panah/Home/End. FAQ native dihapus; jalur informasi tinggal Instagram `@118coffeeclub` dan kontak `bit.ly/Chat118coffee`. Dua kartu event mencolok — KTM kuning dan "Collab corner" berpola kotak-kotak — tidak ada lagi; pola kotak-kotak hilang dari `globals.css` dan Community hanya menyisakan tekstur titik halus, dengan promo mahasiswa pindah ke catatan KTM `#f1c84a` yang diputar -7°. Palet porcelain/burgundy/stone diganti token cream `#f4efe6`, paper `#faf8f5`, green `#1f5e34`, green-dark `#164727`, blue `#29499e`, wood `#9e7b56`, ink `#383634`, muted `#6f6a63`; tipografi beralih dari IBM Plex Sans ke DM Sans plus Bagel Fat One.

**Terbuka.** Persetujuan klien atas hak pakai foto, termasuk set `baru.jpeg` dan `baru1.jpeg`–`baru8.jpeg`; sebagian foto mahjong membawa tanda AI pada berkas sumber dan tidak boleh dipresentasikan sebagai dokumentasi peristiwa nyata. Jam Minggu dan hari libur belum terkonfirmasi. Harga dan ketersediaan menu terkini belum terverifikasi. `metadataBase` di `layout.tsx` masih menunjuk domain preview dan `robots` masih `noindex, nofollow`. Safari dan perangkat fisik belum diuji. Baseline `before/desktop.png` dan `before/mobile.png` berasal dari desain lama dan tidak lagi menggambarkan halaman sekarang.
