import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Luminae — Premium Estetik Klinika & Tədris Akademiyası",
    template: "%s | Luminae",
  },
  description:
    "Dünya səviyyəli estetik müalicələr keçirin və aparıcı tibb ekspertlərinin rəhbərliyi altında eksklüziv canlı tədris proqramlarına qoşulun. Görüş rezerv edin və ya bu gün qeydiyyatdan keçin.",
  keywords: [
    "estetik klinika",
    "tibbi tədris akademiyası",
    "botoks",
    "fillerlər",
    "lazer müalicələri",
    "peşəkar təlim",
    "estetik tibb",
    "Azərbaycan",
  ],
  openGraph: {
    type: "website",
    locale: "az_AZ",
    siteName: "Luminae",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="az"
      className={`${montserrat.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col" style={{ background: "#F3F4F0", color: "#1E2925" }}>
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
