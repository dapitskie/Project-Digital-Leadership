# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dua audiens seimbang:

1. Mahasiswa dan pekerja di sekitar kampus Petra, Siwalankerto — butuh tempat nugas dan ngopi yang tenang, meja lega, mudah dijangkau.
2. Komunitas mahjong Surabaya — mencari meja bermain di lantai dua, sering datang berkelompok.

Keduanya datang langsung (walk-in). Halaman dibuka di ponsel tepat sebelum berangkat, bukan untuk transaksi online.

## Product Purpose

Landing page satu halaman untuk One Eighteenth Coffee Mahjong: membuat orang memutuskan datang. Keberhasilan berarti klik ke Google Maps atau Instagram/DM, bukan pemesanan atau pembelian di situs.

## Positioning

Satu tempat, dua lantai: kopi di bawah, meja mahjong di atas ("Coffee downstairs, tiles upstairs"), beroperasi sejak 2015. Bukan kafe bertema — ruang bermain mahjong yang juga menyeduh kopi, kombinasi yang jarang di Surabaya Selatan.

## Operating Context

- Lokasi fisik Jl. Siwalankerto No. 118, Wonocolo, Surabaya; dekat kampus Petra.
- Jam Senin–Sabtu 10.00–22.00 WIB; Minggu dan hari libur mengikuti pengumuman Instagram.
- Kontak lewat Instagram @118coffeeclub dan bit.ly/Chat118coffee.
- Papan menu difoto; dialog menu hanya referensi visual, bukan harga atau stok terkini.
- Foto yang dipakai berasal dari set asli cafe: `baru.jpeg`, `baru1.jpeg`–`baru8.jpeg`, `space-02.webp`–`space-06.webp`, `images/cc0/latte.webp`.

## Capabilities and Constraints

- Satu rute statis Next.js 16 App Router, React 19, dan CSS; build diekspor ke `out/` lalu disajikan `scripts/serve.mjs`.
- Font lokal (Instrument Serif, DM Sans, Bagel Fat One) lewat `next/font/local`; tanpa API key dan tanpa permintaan font saat runtime.
- GSAP untuk reveal dan parallax; konten tetap terlihat tanpa JavaScript dan saat reduced motion aktif.
- Hak pakai seluruh set foto saat ini dikonfirmasi pengguna pada 26 November 2026.
- Larangan klaim: tanpa harga, ketersediaan menu terkini, jam Minggu, nomor telepon, reservasi, Wi-Fi, parkir, status halal, atau fasilitas lain yang belum terverifikasi. Tanpa testimoni, rating, jumlah pengunjung, atau penghargaan.
- Sebagian foto mahjong membawa tanda AI pada berkas sumber; jangan dipakai sebagai dokumentasi peristiwa nyata.
- Status peluncuran: preview internal. `robots` masih `noindex, nofollow` dan `metadataBase` masih domain preview; domain resmi belum ditetapkan.

## Brand Commitments

- Nama: One Eighteenth Coffee Mahjong (118th Coffee / One Eighteenth Coffee).
- Identitas: kopi dan mahjong; "Coffee downstairs, tiles upstairs"; berdiri 2015 menurut bio resmi.
- Suara: hangat, santai, lokal Surabaya, bahasa Indonesia; menyapa tanpa slogan berulang.
- Warna dan tipografi yang dipakai adalah keputusan desain, bukan brand guideline resmi; jangan menyebutnya logo atau identitas resmi 118th.

## Evidence on Hand

- `docs/research.md` — fakta bio Instagram, alamat dari data usaha Pemkot Surabaya, sumber dan batas kepastian.
- `docs/visual-research.md` — token warna, tipografi, layout, dan motion yang benar-benar dipakai halaman.
- `docs/ui-review/plan.md` dan `docs/verification.md` — riwayat review UI dan hasil verifikasi.
- `public/fonts/` — berkas font dan lisensi OFL.
- Tidak ada: brand guideline resmi, daftar harga terkini, konfirmasi jam Minggu, nomor telepon, statistik pengunjung.

## Product Principles

1. Kebenaran dulu: tampilkan hanya fakta bersumber; fakta terbuka diarahkan ke Instagram, tidak ditebak.
2. Foto asli adalah bukti utama; jangan menggantinya dengan ilustrasi atau foto AI yang menyamar sebagai cafe.
3. Dua audiens, satu jalur: kopi dan mahjong tampil seimbang; ajakan utama selalu menuju kunjungan fisik.
4. Ringan dan tahan tanpa JavaScript: konten terbaca sebelum dekorasi bekerja.
5. Rapi mengikuti tempat, bukan template: bahasa visual dari kertas menu dan meja permainan, bukan tren generik.

## Accessibility & Inclusion

- Kontras teks ≥4.5:1 (sudah diukur di `docs/visual-research.md`); target sentuh 44px ke atas; fokus keyboard terlihat (outline 3px).
- Dukungan reduced motion dan tanpa JavaScript; skip link serta Escape untuk menu dan dialog.
- Bahasa Indonesia; teks fungsional 12–16px.