"use client";

interface SizeSelectorProps {
  sizes: string[];
  selectedSize: string;
  onSelect: (size: string) => void;
}

export default function SizeSelector({ sizes, selectedSize, onSelect }: SizeSelectorProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-semibold text-gray-800">Select Size</span>
        <button className="text-xs text-[#F43397] hover:underline font-medium">
          Size Chart
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => onSelect(size)}
            className={`px-4 py-2 rounded-full text-sm font-medium border-2 transition-all duration-200 ${
              selectedSize === size
                ? "border-[#F43397] bg-[#FCE7F3] text-[#F43397] font-semibold"
                : "border-gray-200 text-gray-600 hover:border-pink-300 hover:bg-pink-50"
            }`}
            aria-label={`Select size ${size}`}
            aria-pressed={selectedSize === size}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
