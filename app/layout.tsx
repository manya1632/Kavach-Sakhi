import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/common/Toast";
import PublicLayout from "@/components/layout/PublicLayout";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Meesho – India's Social Commerce Platform | Kavach Saathi AI",
  description:
    "Shop online at best prices on Meesho – India's #1 social commerce app. Protected by Kavach Saathi AI – the agentic AI shield for every Bharat woman.",
  keywords: ["meesho", "online shopping", "saree", "kurta", "kavach saathi", "india fashion"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="font-inter bg-white text-gray-900 antialiased">
        <ToastProvider>
          <PublicLayout>{children}</PublicLayout>
        </ToastProvider>
      </body>
    </html>
  );
}
