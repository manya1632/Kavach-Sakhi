"use client";

import Link from "next/link";
import { ShieldAlert, ArrowLeft, Home } from "lucide-react";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-gray-50/50">
      <div className="max-w-md w-full text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="w-24 h-24 bg-pink-50 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-pink-100 shadow-premium"
        >
          <ShieldAlert className="w-12 h-12 text-[#F43397]" />
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-4xl font-extrabold text-gray-900 mb-3 tracking-tight"
          style={{ fontFamily: "var(--font-poppins)" }}
        >
          Page Not Found
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 text-sm mb-8 leading-relaxed"
        >
          Didi, we couldn&apos;t find the page you are looking for. It might have been moved or doesn&apos;t exist.
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <button
            onClick={() => window.history.back()}
            className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-200 hover:border-gray-300 text-gray-700 bg-white font-semibold rounded-xl text-sm transition-all shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" /> Go Back
          </button>
          
          <Link
            href="/"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-[#F43397] text-white font-semibold rounded-xl text-sm hover:bg-[#E91E76] transition-all shadow-premium"
          >
            <Home className="w-4 h-4" /> Home Page
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
