"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Shield, Truck, Tag } from "lucide-react";
import Link from "next/link";

const slides = [
  {
    id: 1,
    tag: "SALE LIVE",
    headline: "Up to 80% Off",
    subtext: "On Kurtas, Sarees, Men's Wear & More",
    cta: "Shop Now",
    ctaLink: "/",
    bg: "from-[#FCE7F3] via-[#FDF2F8] to-white",
    accent: "#F43397",
    icon: <Tag className="w-8 h-8" />,
    badgeText: "80% OFF",
    badgeBg: "bg-[#F43397]",
  },
  {
    id: 2,
    tag: "SPECIAL OFFER",
    headline: "Free Delivery on First Order",
    subtext: "Download Meesho App & Get Free Shipping on Your First 3 Orders",
    cta: "Explore Deals",
    ctaLink: "/",
    bg: "from-[#EFF6FF] via-[#DBEAFE] to-white",
    accent: "#3B82F6",
    icon: <Truck className="w-8 h-8" />,
    badgeText: "FREE",
    badgeBg: "bg-blue-500",
  },
  {
    id: 3,
    tag: "NEW FEATURE",
    headline: "Kavach Saathi Now Protects Every Order",
    subtext: "AI-powered size matching, fake review filter, video return verification & more",
    cta: "Learn More",
    ctaLink: "/product/1",
    bg: "from-[#F5F0FF] via-[#EDE9FE] to-white",
    accent: "#501049",
    icon: <Shield className="w-8 h-8" />,
    badgeText: "AI SHIELD",
    badgeBg: "bg-[#501049]",
    isKavach: true,
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const goTo = (idx: number) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const next = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const slide = slides[current];

  return (
    <div className="relative overflow-hidden rounded-xl mx-4 sm:mx-0 mb-8">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          initial={{ x: direction * 100 + "%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -direction * 100 + "%", opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className={`bg-gradient-to-r ${slide.bg} rounded-xl`}
        >
          <div className="max-w-7xl mx-auto px-6 sm:px-12 py-12 sm:py-16 flex items-center justify-between gap-8">
            <div className="flex-1">
              <span
                className={`inline-block text-white text-xs font-bold px-3 py-1 rounded-full mb-3 ${slide.badgeBg}`}
              >
                {slide.badgeText}
              </span>
              <h1
                className="text-3xl sm:text-4xl font-bold mb-3 leading-tight"
                style={{ color: slide.accent, fontFamily: "var(--font-poppins)" }}
              >
                {slide.headline}
              </h1>
              <p className="text-gray-600 text-sm sm:text-base mb-6 max-w-md leading-relaxed">
                {slide.subtext}
              </p>
              {slide.isKavach && (
                <div className="flex flex-wrap gap-2 mb-5">
                  {["Size AI", "Review Filter", "Video Return", "DigiPIN", "Voice Q&A"].map((f) => (
                    <span key={f} className="bg-white/70 border border-purple-200 text-[#501049] text-xs px-2.5 py-1 rounded-full font-medium">
                      {f}
                    </span>
                  ))}
                </div>
              )}
              <Link
                href={slide.ctaLink}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-white font-semibold text-sm transition-transform hover:scale-105 active:scale-95"
                style={{ backgroundColor: slide.accent }}
                aria-label={slide.cta}
              >
                {slide.cta} →
              </Link>
            </div>
            <div className="hidden sm:flex flex-col items-center justify-center w-32 h-32 rounded-full bg-white/50 backdrop-blur-sm shadow-lg"
              style={{ color: slide.accent }}>
              {slide.icon}
              <span className="text-xs font-bold mt-2 text-center" style={{ color: slide.accent }}>
                {slide.tag}
              </span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 rounded-full shadow flex items-center justify-center hover:bg-white transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-4 h-4 text-gray-600" />
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 rounded-full shadow flex items-center justify-center hover:bg-white transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="w-4 h-4 text-gray-600" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`rounded-full transition-all duration-300 ${
              i === current ? "w-6 h-2 bg-[#F43397]" : "w-2 h-2 bg-gray-300"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
