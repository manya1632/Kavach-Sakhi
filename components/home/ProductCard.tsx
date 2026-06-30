"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import { Product } from "@/lib/mockData";
import { formatNumber } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ duration: 0.2 }}
      className="group"
    >
      <Link href={`/product/${product.id}`} aria-label={`View ${product.name}`}>
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden cursor-pointer transition-shadow hover:shadow-lg hover:border-pink-100">
          {/* Image */}
          <div className="relative aspect-square overflow-hidden bg-gray-50">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              unoptimized
            />
            {/* Discount badge */}
            <span className="absolute top-2 left-2 bg-green-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
              {product.discount}% OFF
            </span>
          </div>

          {/* Details */}
          <div className="p-2.5">
            <p className="text-xs text-gray-700 leading-snug line-clamp-2 mb-1.5 min-h-[2.5rem]">
              {product.name}
            </p>

            {/* Price */}
            <div className="flex items-center gap-1.5 mb-1">
              <span className="text-sm font-bold text-[#F43397]">
                ₹{product.price}
              </span>
              <span className="text-[11px] text-gray-400 line-through">
                ₹{product.originalPrice}
              </span>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-1.5">
              <div className="flex items-center gap-0.5 bg-green-500 text-white text-[10px] px-1.5 py-0.5 rounded">
                <Star className="w-2.5 h-2.5 fill-white" />
                <span className="font-semibold">{product.rating}</span>
              </div>
              <span className="text-[10px] text-gray-400">
                ({formatNumber(product.reviewCount)})
              </span>
            </div>

            {/* Free delivery */}
            <span className="text-[10px] text-gray-500 bg-gray-50 px-2 py-0.5 rounded-full border border-gray-100">
              Free Delivery
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
