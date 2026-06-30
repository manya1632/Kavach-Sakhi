"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Shield, CheckCircle, Sparkles } from "lucide-react";
import { KavachBadge } from "@/components/common/KavachBadge";
import { useToast } from "@/components/common/Toast";

const productSchema = z.object({
  name: z.string().min(3, "Name too short"),
  category: z.string().min(1, "Required"),
  subcategory: z.string().min(1, "Required"),
  color: z.string().min(1, "Required"),
  colorHex: z.string(),
  fabric: z.string().min(1, "Required"),
  gsm: z.coerce.number().min(1),
  chestCm: z.coerce.number().min(1),
  lengthCm: z.coerce.number().min(1),
  sleeveCm: z.coerce.number().min(1),
  washingCare: z.string().min(1, "Required"),
  mrp: z.coerce.number().min(1),
  sellingPrice: z.coerce.number().min(1),
});

type ProductForm = z.infer<typeof productSchema>;

const AI_VIEWS = [
  { label: "AI: Front View", gradient: "from-pink-400 to-rose-600" },
  { label: "AI: Back View", gradient: "from-purple-400 to-indigo-600" },
  { label: "AI: Left Side", gradient: "from-orange-400 to-red-500" },
  { label: "AI: Right Side", gradient: "from-teal-400 to-cyan-600" },
];

const SIZE_CHART = [
  { size: "S", chest: "34", waist: "28", hip: "36", length: "40" },
  { size: "M", chest: "36", waist: "30", hip: "38", length: "41" },
  { size: "L", chest: "38", waist: "32", hip: "40", length: "42" },
  { size: "XL", chest: "40", waist: "34", hip: "42", length: "43" },
  { size: "XXL", chest: "42", waist: "36", hip: "44", length: "44" },
];

export default function AIGenerationResults() {
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();
  const { showToast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductForm>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "Floral Print Cotton Kurta",
      category: "Women Ethnic",
      subcategory: "Kurtas",
      color: "Light Pink",
      colorHex: "#FF6B9D",
      fabric: "60% Cotton, 40% Polyester",
      gsm: 180,
      chestCm: 38,
      lengthCm: 42,
      sleeveCm: 24,
      washingCare: "Hand wash cold",
      mrp: 599,
      sellingPrice: 299,
    },
  });

  const onSubmit = async (data: ProductForm) => {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    showToast("Product listed successfully! 🎉 Your listing is now live on Meesho.", "success");
    setTimeout(() => router.push("/seller/dashboard"), 1500);
  };

  const ValidatedBadge = () => (
    <span className="inline-flex items-center gap-1 text-[10px] text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded-full ml-2">
      <CheckCircle className="w-2.5 h-2.5" /> AI Validated
    </span>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center gap-3 mb-6">
        <Sparkles className="w-6 h-6 text-[#F43397]" />
        <div>
          <h2 className="text-lg font-bold text-gray-900">AI Generated Catalog</h2>
          <p className="text-xs text-gray-500">Review and confirm your auto-generated listing</p>
        </div>
        <KavachBadge size="sm" className="ml-auto" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* LEFT: AI generated model shots */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3 text-sm">AI-Generated Model Shots</h3>
          <div className="grid grid-cols-2 gap-3">
            {AI_VIEWS.map((view, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className={`aspect-square rounded-xl bg-gradient-to-br ${view.gradient} relative overflow-hidden flex items-end p-3`}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white/20 text-4xl font-bold" style={{ fontFamily: "var(--font-poppins)" }}>
                    AI
                  </div>
                </div>
                <div className="relative z-10 space-y-1 w-full">
                  <div className="bg-black/30 backdrop-blur-sm rounded-lg px-2 py-1">
                    <p className="text-white text-xs font-semibold">{view.label}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-black/20 backdrop-blur-sm rounded-lg px-2 py-0.5 w-fit">
                    <Shield className="w-2.5 h-2.5 text-white" />
                    <span className="text-[9px] text-white/90">Nano Banana 2</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* RIGHT: Pre-filled form */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3 text-sm flex items-center gap-2">
            Honest Spec Enforcer
            <span className="text-[10px] text-[#501049] bg-purple-50 px-2 py-0.5 rounded-full">Feature 2</span>
          </h3>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            {/* Product Name */}
            <div>
              <label className="text-xs font-medium text-gray-600 flex items-center">
                Product Name <ValidatedBadge />
              </label>
              <input
                {...register("name")}
                className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F43397] focus:ring-1 focus:ring-pink-100"
              />
              {errors.name && <p className="text-xs text-red-500 mt-0.5">{errors.name.message}</p>}
            </div>

            {/* Category */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-medium text-gray-600 flex items-center">
                  Category <ValidatedBadge />
                </label>
                <select
                  {...register("category")}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F43397] bg-white"
                >
                  <option>Women Ethnic</option>
                  <option>Women Western</option>
                  <option>Men</option>
                  <option>Kids</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 flex items-center">
                  Sub-category <ValidatedBadge />
                </label>
                <select
                  {...register("subcategory")}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F43397] bg-white"
                >
                  <option>Kurtas</option>
                  <option>Sarees</option>
                  <option>Lehengas</option>
                  <option>Suits</option>
                </select>
              </div>
            </div>

            {/* Color */}
            <div>
              <label className="text-xs font-medium text-gray-600 flex items-center">
                Color <ValidatedBadge />
              </label>
              <div className="flex gap-2 mt-1">
                <input
                  {...register("color")}
                  className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F43397]"
                  placeholder="Color name"
                />
                <div className="flex items-center gap-1.5 border border-gray-200 rounded-lg px-2.5">
                  <input
                    type="color"
                    {...register("colorHex")}
                    className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
                    aria-label="Color picker"
                  />
                  <span className="text-xs text-gray-500 font-mono">#FF6B9D</span>
                </div>
              </div>
            </div>

            {/* Fabric */}
            <div>
              <label className="text-xs font-medium text-gray-600 flex items-center">
                Fabric <ValidatedBadge />
              </label>
              <input
                {...register("fabric")}
                className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F43397]"
              />
            </div>

            {/* GSM + Dimensions */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-medium text-gray-600 flex items-center">
                  GSM <ValidatedBadge />
                </label>
                <input
                  type="number"
                  {...register("gsm")}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F43397]"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600">Washing Care</label>
                <input
                  {...register("washingCare")}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F43397]"
                />
              </div>
            </div>

            {/* Dimensions */}
            <div>
              <label className="text-xs font-medium text-gray-600 flex items-center mb-1">
                Dimensions (cm) <ValidatedBadge />
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Chest", name: "chestCm" as const },
                  { label: "Length", name: "lengthCm" as const },
                  { label: "Sleeve", name: "sleeveCm" as const },
                ].map(({ label, name }) => (
                  <div key={name}>
                    <label className="text-[10px] text-gray-500">{label}</label>
                    <input
                      type="number"
                      {...register(name)}
                      className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:border-[#F43397]"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-medium text-gray-600">MRP (₹)</label>
                <input
                  type="number"
                  {...register("mrp")}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F43397]"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600">Selling Price (₹)</label>
                <input
                  type="number"
                  {...register("sellingPrice")}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F43397]"
                />
              </div>
            </div>

            {/* Size chart */}
            <div>
              <label className="text-xs font-medium text-gray-600 flex items-center mb-2">
                Size Chart <ValidatedBadge />
              </label>
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <table className="w-full text-xs">
                  <thead className="bg-gray-50">
                    <tr>
                      {["Size", "Chest", "Waist", "Hip", "Length"].map((h) => (
                        <th key={h} className="px-2 py-2 text-left font-semibold text-gray-600">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {SIZE_CHART.map((row) => (
                      <tr key={row.size} className="border-t border-gray-100 hover:bg-gray-50">
                        <td className="px-2 py-2 font-semibold text-[#F43397]">{row.size}</td>
                        <td className="px-2 py-2">{row.chest}"</td>
                        <td className="px-2 py-2">{row.waist}"</td>
                        <td className="px-2 py-2">{row.hip}"</td>
                        <td className="px-2 py-2">{row.length}"</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <motion.button
              type="submit"
              disabled={submitting}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-[#F43397] text-white font-bold rounded-xl hover:bg-[#E91E76] transition-colors disabled:opacity-70 flex items-center justify-center gap-2 text-base shadow-lg shadow-pink-200 mt-4"
              aria-label="Confirm and list product"
            >
              {submitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Listing your product...
                </>
              ) : (
                <>
                  <Shield className="w-5 h-5" />
                  Confirm & List Product
                </>
              )}
            </motion.button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
