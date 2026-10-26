import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const plexSans = localFont({
  src: "../../public/fonts/ibm-plex-sans.ttf",
  weight: "100 700",
  variable: "--font-sans",
  display: "swap",
});
const instrumentSerif = localFont({
  src: [
    { path: "../../public/fonts/instrument-serif.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "118th Coffee — Coffee, Mahjong & Good Company | Surabaya",
  description:
    "Coffee downstairs, tiles upstairs. Kenalan dengan One Eighteenth Coffee Mahjong di Jl. Siwalankerto No. 118, Surabaya. Ngopi, ngobrol, dan main mahjong sejak 2015.",
  applicationName: "118th Coffee",
  metadataBase: new URL(
    "https://one-eighteenth-coffee-siwalankerto.rosylemur258.chatgpt.site",
  ),
  alternates: { canonical: "/" },
  openGraph: {
    title: "118th Coffee — Good coffee. Better company.",
    description:
      "Tempat singgah untuk secangkir kopi, cerita baru, dan satu ronde lagi. Siwalankerto, Surabaya.",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/images/space-05.webp",
        width: 1280,
        height: 720,
        alt: "One Eighteenth Coffee, Surabaya",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: false, follow: false },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#7a2e3a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${plexSans.variable} ${instrumentSerif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
