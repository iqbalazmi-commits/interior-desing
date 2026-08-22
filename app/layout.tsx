import type { Metadata } from "next";
import { Playfair_Display, Jost } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/PageTransition";
import WhatsAppFAB from "@/components/WhatsAppFAB";

const editorial = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-editorial",
  display: "swap",
});

const body = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SpaceDesigning Limited — Bespoke Spatial & Interior Design",
  description:
    "SpaceDesigning Limited is an international interior and spatial design studio operating across India, the United Kingdom, and the Middle East. Curating global luxury since 2015.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${editorial.variable} ${body.variable}`}>
      <body className="font-sans antialiased">
        <div className="noise-overlay" />
        <CustomCursor />
        <SmoothScroll>
          <Navbar />
          <PageTransition>{children}</PageTransition>
          <Footer />
          <WhatsAppFAB />
        </SmoothScroll>
      </body>
    </html>
  );
}
