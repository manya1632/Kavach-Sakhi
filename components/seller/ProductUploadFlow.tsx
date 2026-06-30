"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, ImagePlus, ChevronRight, Shield, Sparkles, CheckCircle } from "lucide-react";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import AIGenerationResults from "./AIGenerationResults";

type UploadStep = 1 | 2 | 3 | 4 | 5;

export default function ProductUploadFlow() {
  const [step, setStep] = useState<UploadStep>(1);
  const [productImages, setProductImages] = useState<string[]>([]);
  const [catalogImage, setCatalogImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [generationDone, setGenerationDone] = useState(false);
  const productInputRef = useRef<HTMLInputElement>(null);
  const catalogInputRef = useRef<HTMLInputElement>(null);

  const handleProductImages = (files: FileList | null) => {
    if (!files) return;
    const newImages: string[] = [];
    Array.from(files).slice(0, 4).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        newImages.push(e.target?.result as string);
        if (newImages.length === Math.min(files.length, 4)) {
          setProductImages((prev) => [...prev, ...newImages].slice(0, 4));
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleCatalogImage = (files: FileList | null) => {
    if (!files || !files[0]) return;
    const reader = new FileReader();
    reader.onload = (e) => setCatalogImage(e.target?.result as string);
    reader.readAsDataURL(files[0]);
  };

  const handleGenerate = () => {
    setStep(4);
    setIsGenerating(true);
    let progress = 0;
    const messages = ["Analyzing product photos...", "Extracting specifications...", "Generating model shots...", "Validating data..."];
    const interval = setInterval(() => {
      progress += 25;
      setGenerationProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsGenerating(false);
          setGenerationDone(true);
          setStep(5);
        }, 500);
      }
    }, 750);
  };

  const progressMessages = [
    "Analyzing product photos...",
    "Extracting fabric & color specs...",
    "Generating AI model shots...",
    "Validating specifications...",
  ];

  return (
    <div>
      {/* Step progress bar */}
      <div className="flex items-center gap-2 mb-8">
        {[
          { n: 1, label: "Product Photos" },
          { n: 2, label: "Catalogue" },
          { n: 3, label: "Generate" },
          { n: 4, label: "Processing" },
          { n: 5, label: "Results" },
        ].map(({ n, label }, i) => (
          <div key={n} className="flex items-center gap-2 flex-1">
            <div className={`flex items-center gap-1.5 ${step >= n ? "text-[#F43397]" : "text-gray-400"}`}>
              <div className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0 transition-all ${
                step > n ? "bg-green-500 text-white" :
                step === n ? "bg-[#F43397] text-white" :
                "bg-gray-200 text-gray-500"
              }`}>
                {step > n ? "✓" : n}
              </div>
              <span className="text-xs font-medium hidden sm:block">{label}</span>
            </div>
            {i < 4 && <div className={`flex-1 h-0.5 transition-colors ${step > n ? "bg-green-400" : "bg-gray-200"}`} />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* STEP 1: Upload product photos */}
        {step === 1 && (
          <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h2 className="text-lg font-bold text-gray-900 mb-1">Upload Product Photos</h2>
            <p className="text-sm text-gray-500 mb-5">Upload 1–4 clear product images. Better photos = better AI results.</p>

            <div
              className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center cursor-pointer hover:border-[#F43397] hover:bg-pink-50 transition-all mb-4"
              onClick={() => productInputRef.current?.click()}
              role="button"
              aria-label="Upload product images"
            >
              <ImagePlus className="w-10 h-10 text-gray-300 mx-auto mb-3" />
              <p className="font-medium text-gray-600 mb-1">Drag & drop or click to upload</p>
              <p className="text-xs text-gray-400">JPG, PNG, WebP • Max 4 images • 5MB each</p>
              <input
                ref={productInputRef}
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                onChange={(e) => handleProductImages(e.target.files)}
                aria-label="Product image files"
              />
            </div>

            {productImages.length > 0 && (
              <div className="grid grid-cols-4 gap-2 mb-5">
                {productImages.map((img, i) => (
                  <div key={i} className="relative aspect-square rounded-lg overflow-hidden border border-gray-200">
                    <Image src={img} alt={`Product ${i + 1}`} fill className="object-cover" />
                    <button
                      onClick={() => setProductImages((prev) => prev.filter((_, idx) => idx !== i))}
                      className="absolute top-1 right-1 bg-red-500 text-white w-5 h-5 rounded-full text-xs flex items-center justify-center hover:bg-red-600"
                      aria-label={`Remove image ${i + 1}`}
                    >×</button>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => setStep(2)}
              disabled={productImages.length === 0}
              className="w-full py-3.5 bg-[#F43397] text-white font-semibold rounded-xl hover:bg-[#E91E76] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              aria-label="Next step"
            >
              Next Step <ChevronRight className="w-4 h-4" />
            </button>
            {productImages.length === 0 && (
              <p className="text-xs text-gray-400 text-center mt-2">Upload at least 1 photo to continue</p>
            )}
          </motion.div>
        )}

        {/* STEP 2: Upload catalogue */}
        {step === 2 && (
          <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h2 className="text-lg font-bold text-gray-900 mb-1">Upload Catalogue / Spec Sheet</h2>
            <p className="text-sm text-gray-500 mb-5">Upload your seller catalog with sizes, fabric, colors. AI will extract specs automatically.</p>

            <div
              className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center cursor-pointer hover:border-[#F43397] hover:bg-pink-50 transition-all mb-4"
              onClick={() => catalogInputRef.current?.click()}
              role="button"
              aria-label="Upload catalogue image"
            >
              {catalogImage ? (
                <div className="relative w-full max-h-48 overflow-hidden rounded-lg">
                  <Image src={catalogImage} alt="Catalogue" width={400} height={200} className="object-contain mx-auto rounded-lg" />
                </div>
              ) : (
                <>
                  <Upload className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                  <p className="font-medium text-gray-600 mb-1">Upload seller catalog / spec sheet</p>
                  <p className="text-xs text-gray-400">JPG, PNG, PDF • 1 file • 10MB max</p>
                </>
              )}
              <input
                ref={catalogInputRef}
                type="file"
                accept="image/*,.pdf"
                className="hidden"
                onChange={(e) => handleCatalogImage(e.target.files)}
                aria-label="Catalogue file"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-3 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
              >
                ← Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="flex-1 py-3 bg-[#F43397] text-white font-semibold rounded-xl hover:bg-[#E91E76] transition-colors"
                aria-label="Next step"
              >
                Next Step →
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 3: Generate */}
        {step === 3 && (
          <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h2 className="text-lg font-bold text-gray-900 mb-1">Generate Listing with AI</h2>
            <p className="text-sm text-gray-500 mb-6">Kavach Saathi will analyze your photos and auto-generate a complete product listing.</p>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100 rounded-xl p-6 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#501049] rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-bold text-[#501049]">Kavach Saathi AI will:</p>
                  <p className="text-xs text-gray-500">Powered by Nano Banana 2</p>
                </div>
              </div>
              <ul className="space-y-2">
                {[
                  "🖼️ Generate 4 AI model shots (Front, Back, Left, Right)",
                  "📋 Extract fabric, GSM, dimensions automatically",
                  "✅ Validate specs against honest seller standards",
                  "📏 Create complete size chart",
                  "🎨 Identify accurate colors with hex codes",
                ].map((item) => (
                  <li key={item} className="text-sm text-gray-700 flex items-start gap-2">
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(2)}
                className="flex-1 py-3 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
              >
                ← Back
              </button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleGenerate}
                className="flex-2 flex-1 py-3.5 bg-gradient-to-r from-[#F43397] to-[#501049] text-white font-bold rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-lg shadow-pink-200"
                aria-label="Generate listing with AI"
              >
                <Sparkles className="w-5 h-5" />
                Generate Listing with AI
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* STEP 4: AI Processing */}
        {step === 4 && (
          <motion.div key="step4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-10">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-20 h-20 bg-gradient-to-br from-[#FCE7F3] to-[#F5F0FF] rounded-full flex items-center justify-center mx-auto mb-5 shadow-xl"
            >
              <Shield className="w-10 h-10 text-[#F43397]" />
            </motion.div>
            <h3 className="font-bold text-xl text-gray-900 mb-2">Kavach Saathi is working...</h3>
            <p className="text-sm text-gray-500 mb-6">Analyzing your photos and extracting specs</p>

            <div className="max-w-sm mx-auto mb-6">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>{progressMessages[Math.floor(generationProgress / 25)] || "Processing..."}</span>
                <span>{generationProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <motion.div
                  className="h-2.5 rounded-full bg-gradient-to-r from-[#F43397] to-[#501049]"
                  animate={{ width: `${generationProgress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>

            <p className="text-xs text-gray-400">Please wait, this takes about 3 seconds...</p>
          </motion.div>
        )}

        {/* STEP 5: AI Results */}
        {step === 5 && <AIGenerationResults />}
      </AnimatePresence>
    </div>
  );
}
