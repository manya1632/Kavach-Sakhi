"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ShoppingCart, User, MapPin, Menu, X, Shield } from "lucide-react";
import { useCartStore, useUserStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();
  const { items } = useCartStore();
  const { isLoggedIn, user, isSeller } = useUserStore();

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center h-16 gap-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <span
              className="text-2xl font-bold italic text-[#F43397] tracking-tight"
              style={{ fontFamily: "var(--font-poppins)" }}
            >
              meesho
            </span>
          </Link>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex-1 hidden sm:flex max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Try Saree, Kurti or Search by Product Code"
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#F43397] focus:ring-1 focus:ring-[#F43397] bg-gray-50"
                aria-label="Search products"
              />
            </div>
          </form>

          {/* Right nav items */}
          <div className="hidden md:flex items-center gap-5 ml-auto">
            {/* DigiPIN Button */}
            <Link
              href="/checkout"
              className="flex items-center gap-1.5 px-3 py-1.5 border border-[#F43397] rounded-lg text-[#F43397] text-xs font-semibold hover:bg-[#FCE7F3] transition-colors"
              aria-label="Get DigiPIN"
            >
              <MapPin className="w-3.5 h-3.5" />
              Get DigiPIN
              <span className="ml-1 bg-[#F43397] text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold">NEW</span>
            </Link>

            {/* Become a Seller */}
            <Link
              href="/seller/login"
              className="text-sm font-medium text-gray-700 hover:text-[#F43397] transition-colors whitespace-nowrap"
            >
              Become a Seller
            </Link>

            {/* Profile */}
            <Link
              href={isLoggedIn ? "/orders" : "/seller/login"}
              className="flex flex-col items-center gap-0.5 text-gray-600 hover:text-[#F43397] transition-colors"
              aria-label="Profile"
            >
              <User className="w-5 h-5" />
              <span className="text-[10px] font-medium">
                {isLoggedIn ? user?.name?.split(" ")[0] || "Profile" : "Profile"}
              </span>
            </Link>

            {/* Cart */}
            <Link
              href="/checkout"
              className="relative flex flex-col items-center gap-0.5 text-gray-600 hover:text-[#F43397] transition-colors"
              aria-label={`Cart with ${itemCount} items`}
            >
              <div className="relative">
                <ShoppingCart className="w-5 h-5" />
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-[#F43397] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold"
                  >
                    {itemCount > 9 ? "9+" : itemCount}
                  </motion.span>
                )}
              </div>
              <span className="text-[10px] font-medium">Cart</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden ml-auto text-gray-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile search */}
        <div className="sm:hidden pb-3">
          <form onSubmit={handleSearch}>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Try Saree, Kurti..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#F43397] bg-gray-50"
              />
            </div>
          </form>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-4"
          >
            <Link href="/checkout" className="flex items-center gap-2 text-[#F43397] font-medium text-sm" onClick={() => setMobileMenuOpen(false)}>
              <MapPin className="w-4 h-4" /> Get DigiPIN <span className="bg-[#F43397] text-white text-[9px] px-1.5 py-0.5 rounded-full">NEW</span>
            </Link>
            <Link href="/seller/login" className="text-sm font-medium text-gray-700" onClick={() => setMobileMenuOpen(false)}>Become a Seller</Link>
            <Link href="/orders" className="flex items-center gap-2 text-sm font-medium text-gray-700" onClick={() => setMobileMenuOpen(false)}>
              <User className="w-4 h-4" /> My Orders
            </Link>
            <Link href="/checkout" className="flex items-center gap-2 text-sm font-medium text-gray-700" onClick={() => setMobileMenuOpen(false)}>
              <ShoppingCart className="w-4 h-4" /> Cart {itemCount > 0 && <span className="bg-[#F43397] text-white text-[9px] px-1.5 py-0.5 rounded-full">{itemCount}</span>}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
