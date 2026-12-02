import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const dmSans = localFont({
  src: [
    { path: "../../public/fonts/dm-sans-regular.ttf", weight: "400" },
    { path: "../../public/fonts/dm-sans-medium.ttf", weight: "500" },
  ],
  variable: "--font-sans",
  display: "swap",
});
const instrumentSerif = localFont({
  src: [
    { path: "../../public/fonts/instrument-serif.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
});
const bagel = localFont({ src: "../../public/fonts/bagel-fat-one.woff2", variable: "--font-logo", display: "swap" });
const anybody = localFont({
  src: "../../public/fonts/anybody-latin.woff2",
  weight: "100 900",
  variable: "--font-hero",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "118th Coffee Club: Ngopi, Nugas & Komunitas di Surabaya",
  description:
    "Ruang singgah hangat di Siwalankerto untuk kopi, nugas, ngobrol, dan komunitas. Temukan menu, agenda, lokasi, dan jam buka 118th Coffee.",
  applicationName: "118th Coffee",
  metadataBase: new URL(
    "https://one-eighteenth-coffee-siwalankerto.rosylemur258.chatgpt.site",
  ),
  alternates: { canonical: "/" },
  openGraph: {
    title: "118th Coffee Club: Nugas dulu, pulang nanti.",
    description:
      "Coffee, comfort food, dan ruang komunal di Surabaya Selatan.",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/aset8.jpeg",
        width: 853,
        height: 1280,
        alt: "Minuman di meja 118th Coffee",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: false, follow: false },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#1f5e34",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${dmSans.variable} ${instrumentSerif.variable} ${bagel.variable} ${anybody.variable}`}>
      <body>{children}</body>
    </html>
  );
}
