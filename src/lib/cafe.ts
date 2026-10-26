export const cafe = {
  name: "One Eighteenth Coffee Mahjong",
  instagram: "https://www.instagram.com/118coffeeclub/",
  contact: "https://bit.ly/Chat118coffee",
  maps: "https://www.google.com/maps/search/?api=1&query=One+Eighteenth+Coffee+Jl.+Siwalankerto+118+Surabaya",
  address: "Jl. Siwalankerto No. 118",
  city: "Wonocolo, Surabaya",
  hours: "Senin–Sabtu · 10.00–22.00 WIB",
};

export const menuCategories = [
  {
    id: "coffee",
    label: "Coffee",
    image: "/images/space-04.webp",
    alt: "Kopi latte di meja One Eighteenth Coffee",
    caption: "A little cup of happiness.",
    items: [
      {
        name: "White",
        detail: "Cappuccino, latte, atau piccolo. Teman untuk pelan-pelan.",
      },
      {
        name: "Black",
        detail: "Americano atau espresso. Buat yang suka rasa kopi apa adanya.",
      },
      {
        name: "Umami Café Latte",
        detail: "Pilihan flavored latte untuk mencoba sesuatu yang berbeda.",
      },
      {
        name: "Brown Sugar Latte",
        detail: "Kopi, susu, dan manisnya gula aren dalam satu gelas.",
      },
    ],
  },
  {
    id: "non-coffee",
    label: "Non-coffee",
    image: "/images/space-06.webp",
    alt: "Pilihan minuman dan makanan di One Eighteenth Coffee",
    caption: "Not a coffee person? You're home, too.",
    items: [
      {
        name: "Matcha",
        detail: "Pilihan untuk kamu yang punya ritual hijau sendiri.",
      },
      {
        name: "Earl Grey Latte",
        detail: "Teh dan susu untuk jeda yang lebih lembut.",
      },
      { name: "Chocolate", detail: "Cokelat untuk menghangatkan obrolan." },
      {
        name: "Ice Shaken Tea",
        detail: "Pilihan teh dingin untuk menyegarkan harimu.",
      },
    ],
  },
  {
    id: "food",
    label: "Something to eat",
    image: "/images/space-03.webp",
    alt: "Sajian nasi, ayam, dan telur dari One Eighteenth Coffee",
    caption: "Good conversations need good food.",
    items: [
      {
        name: "Nasi Salted Egg",
        detail: "Pilihan nasi untuk mengisi tenaga sebelum lanjut cerita.",
      },
      {
        name: "Aglio Olio",
        detail: "Pasta untuk menemani waktu santai di 118th.",
      },
      { name: "Waffle", detail: "Sesuatu yang manis untuk menutup hari." },
    ],
  },
] as const;

export const gallery = [
  {
    image: "/images/space-05.webp",
    alt: "Interior One Eighteenth Coffee dengan meja kayu dan dinding bata putih",
    label: "Your little corner",
  },
  {
    image: "/images/space-04.webp",
    alt: "Secangkir latte dengan latte art di One Eighteenth Coffee",
    label: "Made for slow sips",
  },
  {
    image: "/images/space-06.webp",
    alt: "Minuman dan sajian nasi di meja One Eighteenth Coffee",
    label: "Better when shared",
  },
];
