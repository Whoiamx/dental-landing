import type { Metadata } from "next";
import { Fraunces, Manrope, JetBrains_Mono } from "next/font/google";
import { RevealObserver } from "@/components/reveal-observer";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "B&C Odontología · Clínica dental premium en CDMX",
  description:
    "Odontología integral con tecnología de vanguardia. Ortodoncia invisible, carillas, implantes y estética dental. Primera valoración gratis con escáner 3D.",
  openGraph: {
    title: "B&C Odontología",
    description:
      "Clínica dental premium · Ortodoncia, carillas, implantes y estética. Financiamiento sin intereses.",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es-MX"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body>
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
