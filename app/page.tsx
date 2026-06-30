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
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
        {[
          { icon: <Truck className="w-5 h-5 text-[#F43397]" />, title: "Free Delivery", desc: "On orders above ₹500" },
          { icon: <RotateCcw className="w-5 h-5 text-[#F43397]" />, title: "Easy Returns", desc: "7-day return policy" },
          { icon: <Star className="w-5 h-5 text-[#F43397]" />, title: "Verified Products", desc: "AI quality check" },
          { icon: <Shield className="w-5 h-5 text-[#F43397]" />, title: "Kavach Saathi", desc: "AI order protection" },
        ].map((item) => (
          <div key={item.title} className="flex items-center gap-3 bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-premium hover:border-pink-200/50 transition-all duration-300 transform hover:-translate-y-1">
            <div className="w-10 h-10 bg-pink-50 rounded-full flex items-center justify-center flex-shrink-0">
              {item.icon}
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900">{item.title}</p>
              <p className="text-[10px] text-gray-500 mt-0.5">{item.desc}</p>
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

      {/* For You */}
      <ProductGrid
        products={forYouProducts}
        title="For You ✨"
        subtitle="Curated picks based on your style preferences"
      />
    </div>
  );
}
