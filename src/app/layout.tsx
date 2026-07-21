import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";
import { LanguageProvider } from "@/context/LanguageContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Ángel Salazar | Estudiante de Ingeniería de Software",
  description: "Estudiante de Ingeniería de Software apasionado por el desarrollo web, la tecnología y la integración de IA. Creando soluciones digitales desde Tijuana, México.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Ángel Salazar | Estudiante de Ingeniería de Software",
    description: "Creando soluciones digitales desde Tijuana con pasión por la tecnología.",
    url: "https://angelsalazar.dev",
    siteName: "Ángel Salazar Portfolio",
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ángel Salazar | Estudiante de Ingeniería de Software",
    description: "Creando soluciones digitales desde Tijuana con pasión por la tecnología.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        <LanguageProvider>
          <ThemeProvider>
            {children}
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
