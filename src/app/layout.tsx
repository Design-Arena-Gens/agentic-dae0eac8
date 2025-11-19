import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  metadataBase: new URL("https://agentic-dae0eac8.vercel.app"),
  title: "Serenity Spa Boutique · Reserva tu experiencia de bienestar",
  description:
    "Spa boutique en Madrid con tratamientos holísticos, circuitos hidrotermales y rituales de aromaterapia. Reserva tu cita en segundos.",
  openGraph: {
    title: "Serenity Spa Boutique",
    description:
      "Bienestar holístico con terapeutas certificados. Agenda tu ritual ideal.",
    url: "https://agentic-dae0eac8.vercel.app",
    siteName: "Serenity Spa Boutique",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Serenity Spa Boutique",
    description:
      "Descubre un oasis urbano de bienestar. Reserva tu cita en segundos.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

