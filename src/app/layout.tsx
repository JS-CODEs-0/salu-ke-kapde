import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StoreHydrator from "@/components/StoreHydrator";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  display: "swap",
});

const dmSans = DM_Sans({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SALU KE KAPDE | Brutalist Streetwear Delhi",
  description: "Wear what you are. Streetwear by Salu Ke Kapde. Delhi street market meets luxury fashion drop culture. 100% authentic print-inspired clothing.",
  keywords: "streetwear, Delhi fashion, brutalist, print culture, drop culture, oversized, hoodies, tees",
  openGraph: {
    title: "SALU KE KAPDE | Brutalist Streetwear Delhi",
    description: "Wear what you are. Raw Delhi streetwear — unapologetic and real.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${dmSans.variable}`}>
      <head />
      <body className="bg-concrete-canvas text-ink font-dm-sans font-medium antialiased">
        <StoreHydrator />
        <Navbar />
        <main className="min-h-screen pt-28">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
