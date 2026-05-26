import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "LaundryON Express Solo — Laundry Express Gratis Antar Jemput",
  description:
    "Jasa laundry express Solo dengan layanan gratis antar jemput. Cuci kiloan, cuci lipat & cuci setrika cepat, bersih, wangi. Melayani Colomadu, Kartasura, Manahan, Laweyan, Solo Baru.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakartaSans.className}>
      <body className="antialiased bg-white text-gray-900">{children}</body>
    </html>
  );
}
