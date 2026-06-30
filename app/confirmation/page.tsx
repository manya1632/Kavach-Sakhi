"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, Shield, Phone, Package, ArrowRight, ShoppingBag } from "lucide-react";
import { KavachBadge } from "@/components/common/KavachBadge";

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams.get("orderId") || "ORD-2024-123456";
  const [countdown, setCountdown] = useState(30);
  const [callStatus, setCallStatus] = useState<"pending" | "calling" | "done">("pending");

  useEffect(() => {
    // Simulate verification call countdown
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setCallStatus("calling");
          setTimeout(() => setCallStatus("done"), 4000);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 text-center">
      {/* Success animation */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", damping: 15, stiffness: 200 }}
        className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
      >
        <CheckCircle className="w-12 h-12 text-green-500" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h1
          className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2"
          style={{ fontFamily: "var(--font-poppins)" }}
        >
          Order Placed Successfully! 🎉
        </h1>
        <p className="text-gray-500 mb-2">
          Thank you for shopping on Meesho
        </p>
        <div className="inline-flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2 mb-8">
          <Package className="w-4 h-4 text-gray-600" />
          <span className="text-sm font-semibold text-gray-700">Order ID: {orderId}</span>
        </div>

        {/* Kavach Saathi Verification Call - MOST PROMINENT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-[#F43397] to-[#E91E76] rounded-2xl p-6 mb-8 text-left shadow-2xl shadow-pink-200"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              {callStatus === "pending" && (
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <Phone className="w-6 h-6 text-white" />
                </motion.div>
              )}
              {callStatus === "calling" && (
                <motion.div
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ repeat: Infinity, duration: 0.5 }}
                >
                  <Phone className="w-6 h-6 text-white" />
                </motion.div>
              )}
              {callStatus === "done" && <CheckCircle className="w-6 h-6 text-white" />}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Shield className="w-4 h-4 text-white" />
                <span className="text-white/90 text-sm font-bold">Kavach Saathi AI Verification</span>
              </div>
              {callStatus === "pending" && (
                <>
                  <h2 className="text-white text-lg font-bold mb-2">
                    Verification call coming in {countdown}s...
                  </h2>
                  <p className="text-white/80 text-sm leading-relaxed">
                    You will receive a verification call from <strong>Kavach Saathi AI</strong> within{" "}
                    <strong>30 minutes</strong> to confirm your order. This call helps us ensure{" "}
                    <strong>dignity-preserving, accurate delivery</strong> to your address.
                  </p>
                </>
              )}
              {callStatus === "calling" && (
                <div>
                  <h2 className="text-white text-lg font-bold mb-1">📞 Kavach Saathi is calling...</h2>
                  <p className="text-white/80 text-sm">Answer the call to confirm your order delivery details.</p>
                </div>
              )}
              {callStatus === "done" && (
                <div>
                  <h2 className="text-white text-lg font-bold mb-1">✅ Verification Complete!</h2>
                  <p className="text-white/80 text-sm">Your order is confirmed and will be dispatched within 24 hours.</p>
                </div>
              )}
            </div>
          </div>

          {/* Progress bar for countdown */}
          {callStatus === "pending" && (
            <div className="mt-4 bg-white/20 rounded-full h-1.5">
              <motion.div
                className="bg-white rounded-full h-1.5"
                animate={{ width: `${((30 - countdown) / 30) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          )}
        </motion.div>

        {/* Order timeline */}
        <div className="bg-gray-50 rounded-2xl p-5 mb-8 text-left">
          <h3 className="font-semibold text-gray-900 mb-4 text-sm">Order Timeline</h3>
          <div className="space-y-3">
            {[
              { status: "Order Placed", time: "Just now", done: true },
              { status: "Kavach AI Verification", time: "Within 30 min", done: callStatus === "done" },
              { status: "Dispatched from Seller", time: "Within 24 hours", done: false },
              { status: "Out for Delivery", time: "Tomorrow", done: false },
              { status: "Delivered", time: "Expected Tomorrow", done: false },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${item.done ? "bg-green-500" : "bg-gray-200"}`}>
                  {item.done ? (
                    <CheckCircle className="w-4 h-4 text-white" />
                  ) : (
                    <span className="w-2 h-2 bg-gray-400 rounded-full" />
                  )}
                </div>
                <div className="flex-1 flex items-center justify-between">
                  <span className={`text-sm font-medium ${item.done ? "text-gray-900" : "text-gray-500"}`}>
                    {item.status}
                  </span>
                  <span className="text-xs text-gray-400">{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <KavachBadge size="md" className="mx-auto mb-6" label="This order is protected by Kavach Saathi AI" />

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/orders"
            className="flex-1 flex items-center justify-center gap-2 py-3.5 border-2 border-[#F43397] text-[#F43397] font-semibold rounded-xl hover:bg-pink-50 transition-colors text-sm"
          >
            <Package className="w-4 h-4" />
            Track Order
          </Link>
          <Link
            href="/"
            className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-[#F43397] text-white font-semibold rounded-xl hover:bg-[#E91E76] transition-colors text-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            Continue Shopping
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div className="max-w-2xl mx-auto px-4 py-12 text-center text-gray-500">Loading order confirmation...</div>}>
      <ConfirmationContent />
    </Suspense>
  );
}
