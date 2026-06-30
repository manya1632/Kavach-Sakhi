import { PRODUCTS } from "@/lib/mockData";
import HeroBanner from "@/components/home/HeroBanner";
import ProductGrid from "@/components/home/ProductGrid";
import { Shield, Star, Truck, RotateCcw, MapPin, Mic } from "lucide-react";

export default function HomePage() {
  const trendingProducts = PRODUCTS.slice(0, 8);
  const forYouProducts = PRODUCTS.slice(4, 12);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Hero Banner */}
      <HeroBanner />

      {/* Trust badges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
        {[
          { icon: <Truck className="w-5 h-5 text-[#F43397]" />, title: "Free Delivery", desc: "On orders above ₹500" },
          { icon: <RotateCcw className="w-5 h-5 text-[#F43397]" />, title: "Easy Returns", desc: "7-day return policy" },
          { icon: <Star className="w-5 h-5 text-[#F43397]" />, title: "Verified Products", desc: "AI quality check" },
          { icon: <Shield className="w-5 h-5 text-[#F43397]" />, title: "Kavach Saathi", desc: "AI order protection" },
        ].map((item) => (
          <div key={item.title} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3 border border-gray-100">
            <div className="w-9 h-9 bg-pink-50 rounded-full flex items-center justify-center flex-shrink-0">
              {item.icon}
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-900">{item.title}</p>
              <p className="text-[10px] text-gray-500">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Trending Now */}
      <ProductGrid
        products={trendingProducts}
        title="Trending Now 🔥"
        subtitle="Most loved by Meesho shoppers this week"
      />

      {/* Kavach Saathi Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#501049] via-[#7B1E7A] to-[#F43397] rounded-2xl p-6 sm:p-8 mb-10">
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/20 text-white text-xs font-bold px-3 py-1.5 rounded-full mb-4">
              <Shield className="w-3.5 h-3.5" />
              KAVACH SAATHI AI PROTECTION
            </div>
            <h2
              className="text-2xl sm:text-3xl font-bold text-white mb-3 leading-tight"
              style={{ fontFamily: "var(--font-poppins)" }}
            >
              Bharat&apos;s Agentic AI Shield-Companion
            </h2>
            <p className="text-white/80 text-sm leading-relaxed mb-5">
              Every order on Meesho is now protected by Kavach Saathi AI. From fake review filtering to video return verification — we&apos;ve got you covered, didi.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "Size Translator",
                "Review Filter",
                "Video Returns",
                "DigiPIN Address",
                "Hindi Voice AI",
                "Spec Validator",
              ].map((feature) => (
                <span
                  key={feature}
                  className="bg-white/15 text-white text-xs px-2.5 py-1 rounded-full border border-white/20 font-medium"
                >
                  ✓ {feature}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: <Shield className="w-5 h-5" />, title: "Catalog Truth Builder", desc: "AI verifies every product photo" },
              { icon: <Star className="w-5 h-5" />, title: "Review Filter", desc: "Only real, relevant reviews shown" },
              { icon: <Mic className="w-5 h-5" />, title: "Hindi Voice Q&A", desc: "Ask questions in Hindi" },
              { icon: <MapPin className="w-5 h-5" />, title: "DigiPIN Address", desc: "10-meter precise delivery" },
            ].map((item) => (
              <div key={item.title} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-3">
                <div className="text-white mb-2">{item.icon}</div>
                <p className="text-white text-xs font-semibold mb-0.5">{item.title}</p>
                <p className="text-white/70 text-[10px]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
      </div>

      {/* For You */}
      <ProductGrid
        products={forYouProducts}
        title="For You ✨"
        subtitle="Curated picks based on your style preferences"
      />
    </div>
  );
}
