import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Alex_Brush } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: '--font-cormorant',
});

const alexBrush = Alex_Brush({
  subsets: ["latin"],
  weight: ["400"],
  variable: '--font-alex',
});

export const metadata: Metadata = {
  title: "AURA Beauty | Luxury Cosmetics",
  description: "Experience the essence of beauty with our premium, handcrafted cosmetics collection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} ${alexBrush.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col font-sans bg-[#FDFCF0] text-[#2D2D2D] antialiased">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
