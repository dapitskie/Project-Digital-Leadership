# Riset warna dan tipografi 118th Coffee

Pemeriksaan: 27 Oktober 2026. Tujuan: mempertahankan desain clean, mengganti serif editorial yang ditolak pengguna, serta memberi dasar visual untuk loader dan animasi scroll.

## Bukti dan batas kepastian

- Identitas usaha menggabungkan kopi dan mahjong. Bio [Instagram resmi @118coffeeclub](https://www.instagram.com/118coffeeclub/) berhasil diamati langsung pada 26 Oktober, sebagaimana dicatat di `research.md`. Pengambilan ulang lewat web pada 27 Oktober gagal. Karena itu penelitian ini tidak mengklaim telah memverifikasi unggahan atau logo Instagram terbaru.
- Foto interior `public/images/space-05.webp` diperiksa langsung: dinding dan bata putih hangat, meja/lantai kayu, bantalan kursi burgundi. Ini merupakan bukti visual material tempat, bukan panduan merek. Sumber foto adalah [galeri listing FoodMo](https://www.foodmo.id/tempat-makan/one-eighteenth-coffee); asal fotografer dan tanggal foto belum terverifikasi.
- Foto menu `public/images/space-02.webp` memperlihatkan materi cafe dengan judul dan nama menu dalam sans-serif tebal, teks hitam, kertas netral, serta wordmark tulisan tangan di bawah. Jenis font persis tidak diidentifikasi. Foto materi cafe dapat menjadi referensi arah, tetapi distribusinya melalui pihak ketiga, bukan unggahan resmi yang terverifikasi.
- Tidak ditemukan panduan brand dengan kode warna atau spesifikasi font resmi. Seluruh hex dan font rekomendasi berikut merupakan interpretasi desain, bukan klaim identitas resmi cafe.

## Keputusan palet

Krem–burgundi tetap cocok dengan interior yang tersedia. Kurangi kuning pada latar menjadi putih porselen hangat agar lebih bersih, gunakan burgundi sebagai aksen terarah, dan biarkan kayu/foto membawa rasa hangat. Mengganti keseluruhan situs menjadi hijau hanya karena mahjong tidak memiliki dukungan visual yang sama kuat dari foto interior yang diperiksa.

| Peran | Warna | Dasar keputusan |
| --- | --- | --- |
| Latar utama | Porcelain `#F7F6F2` | Interpretasi dinding putih hangat dan kertas menu |
| Aksen/CTA | Burgundy `#7A2E3A` | Interpretasi bantalan kursi pada foto interior |
| Teks utama | Ink `#242321` | Teks menu dan detail interior gelap |
| Panel/garis dekoratif | Stone `#E6E1D8` | Netral pendukung, bukan warna teks |
| Teks sekunder | Warm grey `#665F57` | Hierarki yang tetap terbaca |

Perhitungan sRGB untuk teks pada latar Porcelain: Burgundy 8,52:1; Ink 14,52:1; Warm grey 5,82:1. Ketiganya melewati ambang 4,5:1 untuk teks biasa pada [WCAG 2.2 SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). Ini memvalidasi pasangan warna tersebut, bukan audit aksesibilitas seluruh situs.

## Tipografi yang disarankan

**Keputusan terbaru setelah umpan balik pengguna:** Instrument Serif 400 regular/italic menggantikan Barlow karena pengguna meminta arah yang lebih elegan. Heading menggunakan sentence case dan bobot regular; italic dipakai untuk penekanan singkat. IBM Plex Sans tetap digunakan pada teks isi. File Instrument Serif dan [lisensi SIL OFL resminya](https://github.com/Instrument/instrument-serif) sudah tersedia lokal. Ini penyesuaian kreatif berdasarkan preferensi pengguna, bukan perubahan hasil riset identitas resmi.

Alternatif awal riset adalah **Barlow Semi Condensed 600 untuk heading dan angka 118; IBM Plex Sans 400/500 untuk body, navigasi, dan menu.** Barlow memberi proporsi lebih rapat dan karakter signage, sementara Plex menjaga paragraf terbaca. Alternatif ini telah diganti berdasarkan preferensi pengguna di atas.

- [Repo resmi Barlow oleh Jeremy Tribby](https://github.com/jpt/barlow) mendeskripsikan keluarga grotesk dengan bentuk sedikit membulat, tiga lebar, serta variasi berat. [Distribusi Google Fonts Barlow Semi Condensed](https://github.com/google/fonts/tree/main/ofl/barlowsemicondensed) menyediakan file Semibold. [Lisensi resmi Barlow](https://github.com/jpt/barlow/blob/main/OFL.txt): SIL OFL 1.1.
- [Repo resmi IBM Plex](https://github.com/IBM/plex) menyediakan Sans dan menyatakan dukungan penggunaan pada UI. [Lisensi resmi IBM Plex](https://github.com/IBM/plex/blob/master/LICENSE.txt): SIL OFL 1.1.
- Simpan file font secara lokal dan sertakan salinan lisensi dari distribusi yang digunakan. Font tidak boleh disebut logo resmi atau identitas asli 118th.

## Implikasi motion

Loader pendek dengan angka 118/keping sederhana dapat mengikat nama dan konsep mahjong. Transisi masuk hero, reveal section bertahap, dan parallax foto ringan memberi dinamika tanpa mengubah struktur halaman. Rekomendasi durasi dan bentuk gerakan adalah keputusan desain; tidak ada bukti bahwa cafe mempunyai motion guideline resmi. Hormati reduced motion dan jangan menunda akses konten jika aset atau animasi gagal.
