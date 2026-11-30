import type { Metadata } from "next";
import { Inter, Bebas_Neue, Archivo } from "next/font/google";
import "./globals.css";
import PasswordGate from "./password-gate"; // TIJDELIJK — verwijder deze regel om wachtwoord uit te zetten

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Eman Academy | Voetbaltraining in kleine groepen, Den Haag",
    template: "%s | Eman Academy",
  },
  description:
    "Voetbaltraining voor spelers van 7 tot 14 jaar in Den Haag. Maximaal vijf spelers per groep, onder leiding van Sam Eman.",
  keywords: "voetbal, training, den haag, jeugd, academy, elite, sam eman",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className={`${inter.variable} ${bebas.variable} ${archivo.variable}`}>
      <body><PasswordGate>{children}</PasswordGate></body>
    </html>
  );
}
