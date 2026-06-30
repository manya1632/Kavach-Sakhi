"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ShoppingCart, User, MapPin, Menu, X, Shield } from "lucide-react";
import { useCartStore, useUserStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  
  const { items } = useCartStore();
  const { isLoggedIn, user } = useUserStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  const itemCount = mounted ? items.reduce((sum, item) => sum + item.quantity, 0) : 0;
  const loggedInUser = mounted && isLoggedIn ? user : null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100/80 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center h-16 gap-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 group">
            <span
              className="text-2xl font-black italic text-[#F43397] tracking-tight transition-all duration-300 group-hover:opacity-90 relative"
              style={{ fontFamily: "var(--font-poppins)" }}
            >
              meesho
              <span className="absolute -top-0.5 -right-1.5 w-1.5 h-1.5 bg-[#501049] rounded-full animate-pulse" />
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
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-full text-sm transition-all duration-300 focus:outline-none focus:border-[#F43397] focus:ring-4 focus:ring-pink-100 bg-gray-50 focus:bg-white hover:bg-gray-100"
                aria-label="Search products"
              />
            </div>
          </form>

          {/* Right nav items */}
          <div className="hidden md:flex items-center gap-6 ml-auto">
            {/* DigiPIN Button */}
            <Link
              href="/checkout"
              className="group relative flex items-center gap-1.5 px-4 py-2 border border-[#F43397]/30 hover:border-[#F43397] rounded-full text-[#F43397] text-xs font-semibold hover:bg-pink-50/50 transition-all duration-300 shadow-sm"
              aria-label="Get DigiPIN"
            >
              <MapPin className="w-3.5 h-3.5 animate-bounce" />
              Get DigiPIN
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F43397]"></span>
              </span>
            </Link>

            {/* Become a Seller */}
            <Link
              href="/seller/login"
              className="text-sm font-semibold text-gray-600 hover:text-[#F43397] transition-all duration-200 whitespace-nowrap"
            >
              Become a Seller
            </Link>

            {/* Profile */}
            <Link
              href={mounted && isLoggedIn ? "/orders" : "/seller/login"}
              className="flex flex-col items-center gap-0.5 text-gray-500 hover:text-[#F43397] transition-all duration-200"
              aria-label="Profile"
            >
              <User className="w-5 h-5" />
              <span className="text-[10px] font-bold">
                {loggedInUser ? loggedInUser.name.split(" ")[0] : "Profile"}
              </span>
            </Link>

            {/* Cart */}
            <Link
              href="/checkout"
              className="relative flex flex-col items-center gap-0.5 text-gray-500 hover:text-[#F43397] transition-all duration-200"
              aria-label={`Cart with ${itemCount} items`}
            >
              <div className="relative">
                <ShoppingCart className="w-5 h-5" />
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-[#F43397] text-white text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold border border-white"
                  >
                    {itemCount > 9 ? "9+" : itemCount}
                  </motion.span>
                )}
              </div>
              <span className="text-[10px] font-bold">Cart</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden ml-auto text-gray-600 focus:outline-none"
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
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-[#F43397] bg-gray-50"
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
            className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-4 shadow-inner"
          >
            <Link href="/checkout" className="flex items-center gap-2 text-[#F43397] font-bold text-sm" onClick={() => setMobileMenuOpen(false)}>
              <MapPin className="w-4 h-4" /> Get DigiPIN <span className="bg-[#F43397] text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold">NEW</span>
            </Link>
            <Link href="/seller/login" className="text-sm font-semibold text-gray-700" onClick={() => setMobileMenuOpen(false)}>Become a Seller</Link>
            <Link href="/orders" className="flex items-center gap-2 text-sm font-semibold text-gray-700" onClick={() => setMobileMenuOpen(false)}>
              <User className="w-4 h-4" /> My Orders
            </Link>
            <Link href="/checkout" className="flex items-center gap-2 text-sm font-semibold text-gray-700" onClick={() => setMobileMenuOpen(false)}>
              <ShoppingCart className="w-4 h-4" /> Cart {itemCount > 0 && <span className="bg-[#F43397] text-white text-[9px] px-1.5 py-0.5 rounded-full">{itemCount}</span>}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
