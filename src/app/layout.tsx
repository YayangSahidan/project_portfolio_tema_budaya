import type { Metadata } from "next";
import { IBM_Plex_Mono, Space_Mono } from "next/font/google";
import "./globals.css";

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yayang Sahidan — Portofolio 2026 | Frontend Developer & UI Designer",
  description:
    "Portofolio interaktif Yayang Sahidan (Sahid), Mahasiswa Sistem Informasi ITB STIKOM Bali yang berfokus pada Frontend Development dan UI Design di Denpasar, Bali.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${ibmPlexMono.variable} ${spaceMono.variable}`}
    >
      <body className="min-h-screen bg-canvas text-ink font-mono antialiased selection:bg-coral selection:text-canvas">
        {children}
      </body>
    </html>
  );
}
