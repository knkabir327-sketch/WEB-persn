import type { Metadata } from "next";
import { Cormorant_Garamond, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cafedeflora.in"),
  title: "Café De Flora | Parisian Botanical Conservatory & Tea Room • Chanakyapuri, New Delhi",
  description:
    "Experience a luxurious Parisian floral escape in the heart of Chanakyapuri at Santushti Shopping Complex. Handcrafted European delicacies, artisanal viennoiserie, specialty floral brews, and curated afternoon high tea in an enchanting conservatory setting.",
  keywords: [
    "Cafe De Flora",
    "Chanakyapuri cafe",
    "Santushti Complex cafe",
    "Parisian cafe New Delhi",
    "Floral tea room Delhi",
    "High tea Delhi",
    "Best aesthetic cafe Delhi",
    "Artisanal bakes Chanakyapuri",
  ],
  openGraph: {
    title: "Café De Flora — Parisian Floral Escape | Chanakyapuri, New Delhi",
    description:
      "Handcrafted brews, artisanal European delicacies, and unforgettable botanical floral aesthetics at Santushti Shopping Complex.",
    url: "https://cafedeflora.in",
    siteName: "Café De Flora",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/hero-conservatory.jpg",
        width: 1200,
        height: 675,
        alt: "Café De Flora Botanical Conservatory",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Café De Flora • Chanakyapuri, New Delhi",
    description: "A Parisian Floral Escape in the Heart of Chanakyapuri • Santushti Shopping Complex",
    images: ["/images/hero-conservatory.jpg"],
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
      className={`${cormorant.variable} ${playfair.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col antialiased selection:bg-rose-200 selection:text-espresso-900 bg-travertine-50 text-espresso-900">
        {children}
      </body>
    </html>
  );
}
