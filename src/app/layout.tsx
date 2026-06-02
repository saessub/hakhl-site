import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SULTAN DÖNER | Premium Lezzet Deneyimi",
  description: "İstanbul'un en premium döner restoranı. Geleneksel lezzetleri modern sunumla buluşturan eşsiz bir gastronomi deneyimi.",
  keywords: ["döner", "premium", "restoran", "İstanbul", "lezzet", "gourmet"],
  authors: [{ name: "Sultan Döner" }],
  openGraph: {
    title: "SULTAN DÖNER | Premium Lezzet Deneyimi",
    description: "İstanbul'un en premium döner restoranı. Geleneksel lezzetleri modern sunumla buluşturan eşsiz bir gastronomi deneyimi.",
    type: "website",
    locale: "tr_TR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}