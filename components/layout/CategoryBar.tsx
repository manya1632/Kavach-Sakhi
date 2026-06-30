"use client";

import { useState } from "react";
import Link from "next/link";
import { CATEGORIES } from "@/lib/mockData";

export default function CategoryBar() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <div className="bg-white border-b border-gray-100 sticky top-16 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name === activeCategory ? null : cat.name)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
                activeCategory === cat.name
                  ? "bg-[#FCE7F3] text-[#F43397] font-semibold"
                  : "text-gray-600 hover:bg-gray-50 hover:text-[#F43397]"
              }`}
              aria-label={`Browse ${cat.name}`}
            >
              <span className="text-base leading-none">{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
