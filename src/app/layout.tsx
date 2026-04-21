import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Osmanbey Taksi | Güvenilir ve Hızlı Taksi Hizmeti",
  description: "Osmanbey ve çevresinde 7/24 hızlı, güvenli ve konforlu taksi hizmeti. Havalimanı transferi ve kurumsal ulaşım çözümleri.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`scroll-smooth ${outfit.variable}`}>
      <body className="font-sans min-h-screen bg-white text-slate-900 antialiased flex flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
