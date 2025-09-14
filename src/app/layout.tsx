import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Space_Grotesk({
  variable: "--font-space-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-love-mono",
  subsets: ["latin"],
});
const serif = Instrument_Serif({
  variable: "--font-love-serif",
  subsets: ["latin"],
  weight: ["400"]
});

export const metadata: Metadata = {
  title: "Matchchayn - Match-making on Solana",
  description: "Find love on-chain",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
