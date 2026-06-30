"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Users, TrendingUp, Package, ChevronRight } from "lucide-react";
import { useUserStore } from "@/lib/store";
import { useToast } from "@/components/common/Toast";

export default function SellerLoginPage() {
  const router = useRouter();
  const { login } = useUserStore();
  const { showToast } = useToast();

  const [phone, setPhone] = useState("9876543210");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [sendingOtp, setSendingOtp] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);

  const handleSendOtp = async () => {
    if (phone.length !== 10) {
      showToast("Please enter a valid 10-digit mobile number", "error");
      return;
    }
    setSendingOtp(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSendingOtp(false);
    setOtpSent(true);
    setOtp("123456");
    showToast("OTP sent to +91 " + phone + " (Demo: 123456)", "info");
  };

  const handleLogin = async () => {
    if (otp !== "123456") {
      showToast("Invalid OTP. For demo, use 123456", "error");
      return;
    }
    setLoggingIn(true);
    await new Promise((r) => setTimeout(r, 1500));
    login({ name: "Seller", phone }, true);
    showToast("Welcome to Meesho Seller Hub! 🎉", "success");
    router.push("/seller/dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 max-w-4xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* LEFT: Login form */}
        <div className="p-8 sm:p-10">
          <div className="mb-8">
            <span className="text-2xl font-bold italic text-[#F43397]" style={{ fontFamily: "var(--font-poppins)" }}>
              meesho
            </span>
            <span className="text-sm text-gray-500 font-medium ml-2 bg-gray-100 px-2 py-1 rounded">seller</span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "var(--font-poppins)" }}>
            Welcome Back, Seller!
          </h1>
          <p className="text-gray-500 text-sm mb-8">
            Login to your seller account and manage your products
          </p>

          <div className="space-y-4">
            {/* Phone Number */}
            <div>
              <label htmlFor="sellerPhone" className="block text-xs font-semibold text-gray-700 mb-1.5">
                Mobile Number
              </label>
              <div className="flex">
                <span className="border border-r-0 border-gray-200 rounded-l-xl px-3 py-3.5 text-sm text-gray-500 bg-gray-50">
                  +91
                </span>
                <input
                  id="sellerPhone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  className="flex-1 border border-gray-200 rounded-r-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#F43397] focus:ring-1 focus:ring-pink-100"
                  placeholder="10-digit mobile number"
                  maxLength={10}
                  disabled={otpSent}
                  aria-label="Seller mobile number"
                />
              </div>
            </div>

            {/* Send OTP button */}
            {!otpSent && (
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleSendOtp}
                disabled={sendingOtp || phone.length !== 10}
                className="w-full py-3.5 bg-[#F43397] text-white font-bold rounded-xl hover:bg-[#E91E76] transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                aria-label="Send OTP"
              >
                {sendingOtp ? (
                  <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sending OTP...</>
                ) : (
                  <>Send OTP <ChevronRight className="w-4 h-4" /></>
                )}
              </motion.button>
            )}

            {/* OTP Input */}
            <AnimatePresence>
              {otpSent && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="space-y-3"
                >
                  <div>
                    <label htmlFor="otp" className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Enter OTP
                      <span className="ml-2 text-green-600 font-normal">(Demo OTP: 123456)</span>
                    </label>
                    <input
                      id="otp"
                      type="text"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#F43397] focus:ring-1 focus:ring-pink-100 text-center text-2xl tracking-[0.5em] font-bold"
                      placeholder="••••••"
                      maxLength={6}
                      aria-label="Enter OTP"
                    />
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={handleLogin}
                    disabled={loggingIn || otp.length !== 6}
                    className="w-full py-3.5 bg-[#F43397] text-white font-bold rounded-xl hover:bg-[#E91E76] transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                    aria-label="Login to seller account"
                  >
                    {loggingIn ? (
                      <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Logging in...</>
                    ) : (
                      <>Login to Seller Hub <ChevronRight className="w-4 h-4" /></>
                    )}
                  </motion.button>

                  <button
                    onClick={() => { setOtpSent(false); setOtp(""); }}
                    className="w-full text-sm text-gray-500 hover:text-gray-700 py-1"
                  >
                    Change phone number
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-500">
              New to Meesho Seller?{" "}
              <button className="text-[#F43397] font-semibold hover:underline">
                Register Now
              </button>
            </p>
          </div>
        </div>

        {/* RIGHT: Marketing panel */}
        <div className="hidden md:flex flex-col bg-gradient-to-br from-[#F43397] via-[#E91E76] to-[#501049] p-10 text-white justify-center">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "var(--font-poppins)" }}>
              Sell on Meesho.
            </h2>
            <p className="text-white/80 text-base leading-relaxed">
              Reach <strong className="text-white">264M+ buyers</strong> across India. Zero commission on most categories. Free delivery & returns.
            </p>
          </div>

          <div className="space-y-4 mb-8">
            {[
              { icon: <Users className="w-5 h-5" />, stat: "264M+", label: "Active Buyers" },
              { icon: <Package className="w-5 h-5" />, stat: "0%", label: "Commission on most categories" },
              { icon: <TrendingUp className="w-5 h-5" />, stat: "₹50K+", label: "Avg. monthly seller earnings" },
              { icon: <Shield className="w-5 h-5" />, stat: "AI", label: "Kavach Saathi protects listings" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-4 bg-white/10 rounded-xl px-4 py-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xl font-bold">{item.stat}</p>
                  <p className="text-white/70 text-xs">{item.label}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white/10 border border-white/20 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-4 h-4" />
              <span className="text-sm font-bold">Kavach Saathi for Sellers</span>
            </div>
            <p className="text-xs text-white/75">
              AI-powered catalog builder, honest spec enforcer, and return authenticity verifier. Your listings, protected.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
