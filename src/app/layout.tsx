import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://brunchys-jerusalem.vercel.app"),
  title: "Brunchy's | Brunch Box à Jérusalem",
  description:
    "Box brunch sucrées et salées à Jérusalem. Livraison, retrait à Kyriat Yovel, commandes via WhatsApp.",
  openGraph: {
    title: "Brunchy's | Brunch Box à Jérusalem",
    description:
      "Box brunch sucrées et salées à Jérusalem. Livraison, retrait à Kyriat Yovel, commandes via WhatsApp.",
    locale: "fr_FR",
    type: "website",
    images: ["/images/hero-brunch-box.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brunchy's | Brunch Box à Jérusalem",
    description:
      "Box brunch sucrées et salées à Jérusalem. Livraison, retrait à Kyriat Yovel, commandes via WhatsApp.",
    images: ["/images/hero-brunch-box.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${dmSans.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
