"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, Shield, Info } from "lucide-react";
import { REVIEWS } from "@/lib/mockData";
import { KavachBadge } from "@/components/common/KavachBadge";
import { motion, AnimatePresence } from "framer-motion";

interface ReviewsSectionProps {
  productId: string;
}

export default function ReviewsSection({ productId }: ReviewsSectionProps) {
  const [activeTab, setActiveTab] = useState<"verified" | "all">("verified");
  const [showTooltip, setShowTooltip] = useState(false);

  const allReviews = REVIEWS.filter((r) => r.productId === productId);
  const verifiedReviews = allReviews.filter((r) => r.verified);
  const displayedReviews = activeTab === "verified" ? verifiedReviews : allReviews;

  const avgRating =
    verifiedReviews.reduce((sum, r) => sum + r.rating, 0) /
    (verifiedReviews.length || 1);

  return (
    <div className="mt-8 border-t border-gray-100 pt-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-900" style={{ fontFamily: "var(--font-poppins)" }}>
          Customer Reviews
        </h2>
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-gray-900">{avgRating.toFixed(1)}</span>
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-4 h-4 ${star <= Math.round(avgRating) ? "fill-amber-400 text-amber-400" : "text-gray-300"}`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-500">({allReviews.length} reviews)</span>
        </div>
      </div>

      {/* Kavach Filter Banner */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start gap-3 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-100 rounded-xl p-4 mb-5"
      >
        <Shield className="w-5 h-5 text-[#501049] flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-[#501049]">Kavach Saathi Review Shield Active</p>
          <p className="text-xs text-gray-600 mt-0.5">
            <span className="font-medium text-[#F43397]">15 reviews filtered out</span> — they had irrelevant images (dogs, bedrooms, random objects) that could mislead your decision. Only product-relevant reviews are shown below.
          </p>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1 mb-5 bg-gray-100 rounded-lg p-1 w-fit relative">
        <button
          onClick={() => setActiveTab("verified")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
            activeTab === "verified"
              ? "bg-white text-[#F43397] shadow-sm font-semibold"
              : "text-gray-600 hover:text-gray-900"
          }`}
          aria-pressed={activeTab === "verified"}
        >
          Verified Reviews ({verifiedReviews.length})
        </button>
        <div className="relative">
          <button
            onClick={() => { setActiveTab("all"); setShowTooltip(true); setTimeout(() => setShowTooltip(false), 3000); }}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeTab === "all"
                ? "bg-white text-gray-900 shadow-sm font-semibold"
                : "text-gray-600 hover:text-gray-900"
            }`}
            aria-pressed={activeTab === "all"}
          >
            All Reviews ({allReviews.length})
          </button>
          <AnimatePresence>
            {showTooltip && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="absolute top-full mt-2 right-0 bg-gray-900 text-white text-xs p-2.5 rounded-lg w-56 z-10 shadow-xl"
              >
                <div className="flex items-start gap-1.5">
                  <Info className="w-3 h-3 flex-shrink-0 mt-0.5" />
                  <span>We recommend Verified Reviews for accurate product expectations</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Review List */}
      <div className="space-y-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            {displayedReviews.map((review) => (
              <div key={review.id} className="flex gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                <Image
                  src={review.image}
                  alt={`Review by ${review.userName}`}
                  width={64}
                  height={64}
                  className="rounded-lg object-cover flex-shrink-0"
                  unoptimized
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-900">{review.userName}</span>
                      {review.verified && (
                        <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full font-medium flex items-center gap-0.5">
                          <Shield className="w-2.5 h-2.5" /> Verified
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-gray-400">{review.date}</span>
                  </div>
                  <div className="flex items-center gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-3 h-3 ${star <= review.rating ? "fill-amber-400 text-amber-400" : "text-gray-200"}`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">{review.text}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
