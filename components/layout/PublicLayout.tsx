"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import CategoryBar from "./CategoryBar";
import Footer from "./Footer";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isSellerPage = pathname.startsWith("/seller");

  if (isSellerPage) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      <CategoryBar />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}
