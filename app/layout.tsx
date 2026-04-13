import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "Nancy's Nails Lounge | Nail Salon in Holt, Michigan",
  description: "Luxury nail salon in Holt, Michigan. Manicures, pedicures, gel nails, acrylics and nail art. Walk-ins welcome, appointments preferred. Book today!",
  keywords: "nail salon holt michigan, manicure lansing, pedicure near me, gel nails, acrylic nails, nail art michigan",
  openGraph: {
    title: "Nancy's Nails Lounge | Nail Salon in Holt, Michigan",
    description: "Luxury nail salon in Holt, Michigan. Manicures, pedicures, gel nails, acrylics and nail art.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${lato.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
