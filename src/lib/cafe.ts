export const cafe = {
  name: "One Eighteenth Coffee Mahjong",
  instagram: "https://www.instagram.com/118coffeeclub/",
  contact: "https://bit.ly/Chat118coffee",
  maps: "https://www.google.com/maps/search/?api=1&query=One+Eighteenth+Coffee+Jl.+Siwalankerto+118+Surabaya",
  address: "Jl. Siwalankerto No. 118",
  city: "Wonocolo, Surabaya",
  hours: "Senin–Sabtu · 10.00–22.00 WIB",
};

export const heroPhotos = {
  main: {
    image: "/baru2.jpeg",
    alt: "Barista 118th Coffee menyiapkan espresso di balik bar kayu",
  },
  detail: {
    image: "/baru1.jpeg",
    alt: "Grinder kopi bertempel stiker dan karung biji kopi di bar 118th Coffee",
  },
} as const;

export const menuCategories = [
  {
    id: "coffee",
    label: "Coffee",
    image: "/aset10.jpeg",
    alt: "Barista menuang latte art di 118th Coffee",
    caption: "Kopi untuk memulai.",
    items: ["Espresso based", "Flavoured coffee", "Manual brew"],
  },
  {
    id: "matcha",
    label: "Matcha",
    image: "/aset4.jpeg",
    alt: "Es matcha dengan es krim di atas meja kayu",
    caption: "Jeda yang lebih hijau.",
    items: ["Matcha latte", "Dirty matcha", "Matcha float"],
  },
  {
    id: "food",
    label: "Toast & bites",
    image: "/aset6.jpeg",
    alt: "French toast dengan saus di 118th Coffee",
    caption: "Biar betah lebih lama.",
    items: ["Toast & sweet treats", "Rice bowl", "Pasta & snacks"],
  },
] as const;

export const spaceFeatures = [
  {
    icon: "coffee",
    title: "Nyaman untuk nugas",
    body: "Meja kayu lega dan suasana tenang untuk waktu fokus.",
  },
  {
    icon: "music",
    title: "Datang sendiri, tetap santai",
    body: "Sudut yang tenang untuk kopi, laptop, atau jeda di tengah hari.",
  },
  {
    icon: "pin",
    title: "Dekat kampus Petra",
    body: "Ada di Siwalankerto, gampang dijadikan titik temu di Surabaya Selatan.",
  },
] as const;

export const mahjongRoom = {
  poster: {
    image: "/baru.jpeg",
    alt: "Poster Mahjong playroom 118 coffee club berwarna hijau dengan keping mahjong",
  },
  table: {
    image: "/baru8.jpeg",
    alt: "Barisan keping mahjong di atas meja hijau lantai dua 118th Coffee",
  },
} as const;

export const gallery = [
  { image: "/baru4.jpeg", alt: "Keping mahjong berhamburan di atas meja hijau", label: "Meja hijau, satu putaran lagi" },
  { image: "/images/cc0/latte.webp", alt: "Segelas latte hangat dengan latte art", label: "Seduhan hari ini" },
  { image: "/baru3.jpeg", alt: "Tangan pemain menyusun keping mahjong di meja", label: "Keping mahjong, teh, dan obrolan panjang" },
  { image: "/images/space-06.webp", alt: "Minuman dan makanan disajikan di meja 118th Coffee", label: "Satu meja, banyak cerita" },
  { image: "/baru5.jpeg", alt: "Meja mahjong lantai dua dengan deretan keping biru", label: "Lantai dua, dekat jendela" },
];

export const visitEntrance = {
  image: "/baru7.jpeg",
  alt: "Etalase depan 118th Coffee dengan poster Mahjong playroom saat malam",
};