import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Nails by Hoor — Custom Press-On Nails, Handcrafted in Peshawar",
  description:
    "Luxury custom press-on nails handcrafted with love. Order your dream set on Instagram @nails.by.hoor",
  openGraph: {
    title: "Nails by Hoor — Where every nail tells a story",
    description:
      "Luxury custom press-on nails handcrafted with love in Peshawar. Bridal, glam, minimal, themed — all dreams welcome.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
