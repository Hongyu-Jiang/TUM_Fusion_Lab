import type { Metadata } from "next";
import { Inter, Space_Grotesk, Syne, Instrument_Serif } from "next/font/google";
import "./globals.css";
import AppWrapper from "@/components/common/AppWrapper";

// Font setup
const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter", 
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"], 
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-syne",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  title: "FusionLAB | HochVolt Nexus - Digital Twin & Design",
  description: "A Context-Aware Digital Twin Driven by Hybrid RAG - Fusion Lab Group 2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${syne.variable} ${instrumentSerif.variable} antialiased bg-white text-slate-800`}>
        <AppWrapper>
          {children}
        </AppWrapper>
      </body>
    </html>
  );
}
