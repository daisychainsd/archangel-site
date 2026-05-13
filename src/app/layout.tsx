import type { Metadata } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Hanken_Grotesk,
} from "next/font/google";
import { Grain } from "@/components/grain";
import { Cursor } from "@/components/cursor";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Archangel — Creative Studio",
  description:
    "Creative direction & production for musical artists. Graphic design, media direction, stage design, activations and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${jetbrainsMono.variable} ${hankenGrotesk.variable}`}
    >
      <body>
        <Grain />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
