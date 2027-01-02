import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { CartProvider } from "@/components/cart";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site.ts";
import "./globals.css";

const instrument = localFont({ src: "../node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2", weight: "400 700", variable: "--font-instrument", display: "swap" });
const newsreader = localFont({ src: "./fonts/newsreader-latin.woff2", weight: "300 500", variable: "--font-newsreader", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}. ${site.line}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", locale: "en_IN", images: ["/og.jpg"] },
  twitter: { card: "summary_large_image" },
  robots: site.preview ? { index: false, follow: false } : undefined,
};
export const viewport: Viewport = { themeColor: "#F8F6F1" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${instrument.variable} ${newsreader.variable}`} data-scroll-behavior="smooth">
      <body className="font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-ink focus:p-3 focus:text-ivory">Skip to content</a>
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <Reveal />
        </CartProvider>
      </body>
    </html>
  );
}
