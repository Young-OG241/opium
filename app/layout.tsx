import type { Metadata } from "next";
import { Abril_Fatface, Work_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const displayFont = Abril_Fatface({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Opium Nail Addict — Manucure & Pédicure à Libreville",
  description:
    "Opium Nail Addict, manucure et pédicure à Libreville. Réservation simple par WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${displayFont.variable} ${workSans.variable} ${jetbrainsMono.variable} font-body antialiased bg-cream text-ink`}
      >
        {children}
      </body>
    </html>
  );
}
