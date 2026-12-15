/**
 * TÍTULO: Layout raíz de la aplicación
 *
 * DESCRIPCIÓN:
 * Layout principal que envuelve todas las páginas de la aplicación.
 * Configura fuentes, metadatos y el header de navegación.
 */

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/shared/header";
import { CalculatorWidget } from "@/components/shared/CalculatorWidget";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GestorApp",
  description: "Aplicación GestorApp",
  icons: {
    icon: "/logo-gestoria-hardy.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <div className="flex-1">{children}</div>
        <CalculatorWidget />
      </body>
    </html>
  );
}
