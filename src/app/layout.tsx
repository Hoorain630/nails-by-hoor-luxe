import type { Metadata } from "next";
import { Bodoni_Moda } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

/* Editorial Didone for headings — the Vogue / Dior register. */
const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

/* Modern grotesk for nav, body, and UI. */
const satoshi = localFont({
  variable: "--font-satoshi",
  src: [
    { path: "../fonts/Satoshi-Variable.woff2", weight: "300 900", style: "normal" },
    { path: "../fonts/Satoshi-VariableItalic.woff2", weight: "300 900", style: "italic" },
  ],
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
    <html lang="en" className={`${bodoni.variable} ${satoshi.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
