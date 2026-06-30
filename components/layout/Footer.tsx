"use client";

import Link from "next/link";
import { Shield, Instagram, Facebook, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4 text-sm">About</h3>
            <ul className="space-y-2.5">
              {["About Us", "Press", "Careers", "Sustainability", "Investor Relations"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-xs text-gray-500 hover:text-[#F43397] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4 text-sm">Help</h3>
            <ul className="space-y-2.5">
              {["Customer Support", "Track Order", "Return Policy", "FAQ", "Contact Us"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-xs text-gray-500 hover:text-[#F43397] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4 text-sm">Top Categories</h3>
            <ul className="space-y-2.5">
              {["Women Ethnic", "Women Western", "Men", "Kids", "Home & Kitchen", "Beauty & Health"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-xs text-gray-500 hover:text-[#F43397] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social + Kavach */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4 text-sm">Connect With Us</h3>
            <div className="flex gap-3 mb-6">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <Link
                  key={i}
                  href="#"
                  className="w-8 h-8 rounded-full bg-gray-200 hover:bg-[#F43397] hover:text-white flex items-center justify-center transition-colors text-gray-600"
                  aria-label="Social media"
                >
                  <Icon className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
            <div className="bg-white rounded-xl p-3 border border-pink-100">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-4 h-4 text-[#F43397]" />
                <span className="text-xs font-semibold text-[#501049]">Kavach Saathi AI</span>
              </div>
              <p className="text-[10px] text-gray-500 leading-relaxed">
                Protecting every order, every step, every Bharat woman.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="border-t border-gray-200 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold italic text-[#F43397]" style={{ fontFamily: "var(--font-poppins)" }}>
                meesho
              </span>
              <span className="text-gray-300 hidden md:block">|</span>
              <div className="hidden md:flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-[#501049]" />
                <span className="text-xs text-[#501049] font-semibold">Powered by Kavach Saathi AI</span>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-xs text-gray-500 font-medium">
                Bharat&apos;s Agentic AI Shield-Companion
              </p>
              <p className="text-[11px] text-gray-400 mt-0.5">
                Every order, every step, every Bharat woman.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
            {["Privacy Policy", "Terms of Use", "Grievance Officer", "Sitemap"].map((item) => (
              <Link key={item} href="#" className="text-[11px] text-gray-400 hover:text-gray-600 transition-colors">
                {item}
              </Link>
            ))}
          </div>
          <p className="text-center text-[11px] text-gray-400 mt-4">
            © 2024 Fashnear Technologies Pvt. Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
