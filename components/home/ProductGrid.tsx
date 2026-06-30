"use client";

import { Product } from "@/lib/mockData";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  title: string;
  subtitle?: string;
}

export default function ProductGrid({ products, title, subtitle }: ProductGridProps) {
  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2
            className="text-lg sm:text-xl font-bold text-gray-900"
            style={{ fontFamily: "var(--font-poppins)" }}
          >
            {title}
          </h2>
          {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
        </div>
        <button className="text-xs font-semibold text-[#F43397] hover:underline">
          View All →
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-3 sm:gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
