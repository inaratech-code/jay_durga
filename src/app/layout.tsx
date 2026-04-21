import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import ClientLayoutWrapper from "@/components/layout/ClientLayoutWrapper";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Jay Durga Cosmetics | Premium Wholesale Distributor in Nepal",
  description: "Nepal's trusted cosmetics wholesaler. We supply premier international and local beauty brands to retailers, salons, and individuals across Nepal.",
  keywords: "Cosmetics Wholesale Nepal, Makeup, Skincare, Haircare, Retail Partner, Beauty Brands",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} antialiased min-h-screen flex flex-col hide-scrollbar`}>
        <ClientLayoutWrapper>
          {children}
        </ClientLayoutWrapper>
      </body>
    </html>
  );
}
