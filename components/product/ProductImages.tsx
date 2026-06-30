"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface ProductImagesProps {
  images: string[];
  name: string;
}

export default function ProductImages({ images, name }: ProductImagesProps) {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="flex gap-3">
      {/* Thumbnails */}
      <div className="flex flex-col gap-2">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setSelectedImage(i)}
            className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
              selectedImage === i
                ? "border-[#F43397] shadow-md"
                : "border-gray-200 hover:border-pink-200"
            }`}
            aria-label={`View image ${i + 1}`}
          >
            <Image
              src={img}
              alt={`${name} thumbnail ${i + 1}`}
              fill
              sizes="64px"
              className="object-cover"
              unoptimized
            />
          </button>
        ))}
      </div>

      {/* Main image */}
      <motion.div
        key={selectedImage}
        initial={{ opacity: 0.8, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="relative flex-1 aspect-square rounded-xl overflow-hidden border border-gray-200 bg-gray-50"
      >
        <Image
          src={images[selectedImage]}
          alt={`${name} - view ${selectedImage + 1}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain"
          priority
          unoptimized
        />
      </motion.div>
    </div>
  );
}
