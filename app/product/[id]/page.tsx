"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Star, Shield, CheckCircle, MapPin, Truck, ChevronRight, Share2, Heart } from "lucide-react";
import { PRODUCTS } from "@/lib/mockData";
import { useCartStore } from "@/lib/store";
import { formatNumber } from "@/lib/utils";
import { KavachBadge } from "@/components/common/KavachBadge";
import ProductImages from "@/components/product/ProductImages";
import SizeSelector from "@/components/product/SizeSelector";
import ReviewsSection from "@/components/product/ReviewsSection";
import AISaathiChatWidget from "@/components/product/AISaathiChatWidget";
import { useToast } from "@/components/common/Toast";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { showToast } = useToast();
  const { addItem } = useCartStore();

  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || product.sizes[0]);
  const [wishlisted, setWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    addItem({
      id: `${product.id}-${selectedSize}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: selectedSize,
      quantity: 1,
      seller: product.seller,
    });
    setAddedToCart(true);
    showToast(`${product.name} added to cart! 🛒`, "success");
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/checkout");
  };

  const specs = [
    { label: "Fabric", value: product.fabric },
    { label: "GSM", value: `${product.gsm || "N/A"}` },
    { label: "Pattern", value: "Floral Print" },
    { label: "Neck", value: "Round Neck" },
    { label: "Sleeve", value: "3/4 Sleeve" },
    { label: "Fit", value: "Regular Fit" },
    { label: "Length", value: "Knee Length" },
    { label: "Occasion", value: "Casual, Festive" },
    { label: "Wash Care", value: "Hand Wash Cold" },
    { label: "Country", value: "India" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-xs text-gray-500 mb-5" aria-label="Breadcrumb">
        <a href="/" className="hover:text-[#F43397] transition-colors">Home</a>
        <ChevronRight className="w-3 h-3" />
        <span>{product.category}</span>
        <ChevronRight className="w-3 h-3" />
        <span className="text-gray-900 font-medium truncate max-w-[200px]">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* LEFT: Images */}
        <div>
          <ProductImages images={product.images} name={product.name} />
        </div>

        {/* RIGHT: Product details */}
        <div>
          {/* Title */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <h1
              className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight"
              style={{ fontFamily: "var(--font-poppins)" }}
            >
              {product.name}
            </h1>
            <button
              onClick={() => setWishlisted(!wishlisted)}
              className={`flex-shrink-0 p-2 rounded-full border-2 transition-all ${wishlisted ? "border-red-300 bg-red-50 text-red-500" : "border-gray-200 text-gray-400 hover:border-red-300"}`}
              aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart className={`w-4 h-4 ${wishlisted ? "fill-red-500" : ""}`} />
            </button>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center gap-1 bg-green-500 text-white px-2 py-1 rounded text-sm font-bold">
              <Star className="w-3.5 h-3.5 fill-white" />
              {product.rating}
            </div>
            <span className="text-sm text-gray-500">
              {formatNumber(product.reviewCount)} ratings
            </span>
            <span className="text-gray-300">|</span>
            <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700">
              <Share2 className="w-3.5 h-3.5" /> Share
            </button>
          </div>

          {/* Pricing */}
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl font-bold text-[#F43397]">₹{product.price}</span>
            <span className="text-lg text-gray-400 line-through">₹{product.originalPrice}</span>
            <span className="bg-green-100 text-green-700 text-sm font-bold px-2.5 py-1 rounded">
              {product.discount}% OFF
            </span>
          </div>

          {/* Kavach Badge */}
          <div className="flex items-center gap-2 mb-4">
            <KavachBadge size="md" />
            <span className="text-xs text-gray-500">Order protected by AI</span>
          </div>

          {/* Seller */}
          <div className="flex items-center gap-2 mb-4 p-3 bg-gray-50 rounded-xl border border-gray-100">
            <div className="w-8 h-8 bg-[#F43397] rounded-full flex items-center justify-center text-white text-xs font-bold">
              {product.seller[0]}
            </div>
            <div>
              <p className="text-xs text-gray-500">Sold by</p>
              <div className="flex items-center gap-1">
                <p className="text-sm font-semibold text-gray-800">{product.seller}</p>
                <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                <span className="text-xs text-green-600 font-medium">Verified</span>
              </div>
            </div>
          </div>

          {/* Size selector */}
          <div className="mb-5">
            <SizeSelector
              sizes={product.sizes}
              selectedSize={selectedSize}
              onSelect={setSelectedSize}
            />
          </div>

          {/* Delivery */}
          <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-xl border border-blue-100 mb-5">
            <Truck className="w-4 h-4 text-blue-500 flex-shrink-0" />
            <p className="text-sm text-blue-700">
              <span className="font-medium">Free delivery</span> to{" "}
              <span className="font-semibold">Bilaspur, 495001</span>
              <span className="text-blue-500"> by Tomorrow</span>
            </p>
            <MapPin className="w-3.5 h-3.5 text-blue-400 ml-auto flex-shrink-0" />
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-3 mb-4">
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleAddToCart}
              className={`flex-1 py-3.5 border-2 border-[#F43397] text-[#F43397] font-bold rounded-xl hover:bg-pink-50 transition-all text-sm ${addedToCart ? "bg-pink-50" : ""}`}
              aria-label="Add to cart"
            >
              {addedToCart ? "✓ Added to Cart" : "Add to Cart"}
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleBuyNow}
              className="flex-1 py-3.5 bg-[#F43397] text-white font-bold rounded-xl hover:bg-[#E91E76] transition-colors text-sm shadow-lg shadow-pink-200"
              aria-label="Buy now"
            >
              Buy Now
            </motion.button>
          </div>

          {/* Returns */}
          <div className="flex items-center gap-2 p-3 bg-purple-50 rounded-xl border border-purple-100">
            <Shield className="w-4 h-4 text-[#501049]" />
            <p className="text-xs text-[#501049] font-medium">
              Kavach Saathi 7-day AI-verified return policy • Video verification required
            </p>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mb-8 border-t border-gray-100 pt-8">
        <h2 className="text-lg font-bold text-gray-900 mb-3" style={{ fontFamily: "var(--font-poppins)" }}>
          Product Description
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">{product.description}</p>
      </div>

      {/* Specifications */}
      <div className="mb-8 border-t border-gray-100 pt-8">
        <h2 className="text-lg font-bold text-gray-900 mb-4" style={{ fontFamily: "var(--font-poppins)" }}>
          Specifications
        </h2>
        <div className="overflow-hidden rounded-xl border border-gray-200">
          <table className="w-full text-sm" aria-label="Product specifications">
            <tbody>
              {specs.map((spec, i) => (
                <tr key={spec.label} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                  <td className="px-4 py-3 text-gray-500 font-medium w-1/3">{spec.label}</td>
                  <td className="px-4 py-3 text-gray-800">{spec.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reviews Section - Feature 4 */}
      <ReviewsSection productId={product.id} />

      {/* AI Chat Widget - Feature 3+5 */}
      <AISaathiChatWidget />
    </div>
  );
}
