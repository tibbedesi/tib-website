import type { Metadata } from "next";
import { BottomNav } from "@/components/layout/BottomNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tibb e Desi — Premium Ayurvedic Medicines",
  description:
    "Authentic Ayurvedic formulas for liver detox, men's vitality and blood sugar support. 100% natural. Shop Jigar Gold, Mard e Kamil, Madhumehari.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-white text-[#111] antialiased font-inter pb-16 md:pb-0">
        {children}
        <BottomNav />
      </body>
    </html>
  );
}
