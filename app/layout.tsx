import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/nav/footer";

export const metadata: Metadata = {
  title: "The Desi Edit — Multi-Tenant Location-Tagged Publishing",
  description:
    "An authenticated editorial platform where writers sign up, create public profiles, and publish reviews tagged to specific Desi places and cultural locations.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col justify-between selection:bg-[#C2255C]/20 selection:text-[#C2255C]">
        {/* Background Ambient Blobs & Grain overlay */}
        <div className="bg-ambient" aria-hidden="true">
          <div className="amb-blob amb-blob--rani" />
          <div className="amb-blob amb-blob--marigold" />
        </div>
        <svg className="grain" aria-hidden="true">
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>

        <Navbar />
        <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
