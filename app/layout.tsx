import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-head", display: "swap" });

export const metadata: Metadata = {
  title: "NOVUS · Digitaliza. Automatiza. Crece.",
  description:
    "Aplicaciones móviles y web, automatización e inteligencia artificial para empresas pequeñas, medianas y grandes.",
  openGraph: {
    title: "NOVUS · Digitaliza. Automatiza. Crece.",
    description:
      "Aplicaciones, automatización e inteligencia artificial para empresas que quieren crecer.",
    locale: "es_MX",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f8fc",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${inter.variable} ${grotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
