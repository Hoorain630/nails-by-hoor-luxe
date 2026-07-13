import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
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
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
