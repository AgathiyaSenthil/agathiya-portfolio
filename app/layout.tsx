import type { Metadata } from "next";
import { Fraunces, DM_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import WatercolorCursor from "../components/WatercolorCursor";
import PortfolioInteractions from "../components/PortfolioInteractions";

const fraunces = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Agathiya Senthil — Creative Artist & Designer",
  description:
    "I turn ideas into visual stories. Portfolio of Agathiya Senthil exploring digital design, illustrations, colours and everyday objects.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${fraunces.variable} ${dmSans.variable} ${geistMono.variable} studio-body antialiased`}
      >
        <WatercolorCursor />
        <PortfolioInteractions />
        {children}
      </body>
    </html>
  );
}
