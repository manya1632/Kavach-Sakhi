"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import DigiPinButton from "@/components/checkout/DigiPinButton";
import OrderSummary from "@/components/checkout/OrderSummary";
import { useCartStore } from "@/lib/store";
import { generateOrderId } from "@/lib/utils";
import { useToast } from "@/components/common/Toast";

const addressSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Enter valid 10-digit mobile number"),
  pinCode: z.string().regex(/^\d{6}$/, "Enter valid 6-digit PIN code"),
  address1: z.string().min(5, "Enter complete address"),
  address2: z.string().optional(),
  city: z.string().min(2, "Required"),
  state: z.string().min(2, "Required"),
});

type AddressForm = z.infer<typeof addressSchema>;

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Jammu & Kashmir", "Ladakh",
];

export default function CheckoutPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const { clearCart } = useCartStore();
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<AddressForm>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      fullName: "Sunita Devi",
      phone: "9876543210",
      pinCode: "",
      address1: "123, MG Road, Shastri Nagar",
      address2: "Near Bilaspur Railway Station",
      city: "Bilaspur",
      state: "Chhattisgarh",
    },
  });

  const handleDigiPinDetected = (pin: string) => {
    setValue("pinCode", pin);
    setValue("city", "Bilaspur");
    setValue("state", "Chhattisgarh");
    showToast("PIN code auto-filled from DigiPIN! 📍", "success");
  };

  const onSubmit = async (data: AddressForm) => {
    setIsPlacingOrder(true);
    const orderId = generateOrderId();
    await new Promise((r) => setTimeout(r, 1500));
    clearCart();
    router.push(`/confirmation?orderId=${orderId}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-xs text-gray-500 mb-6" aria-label="Breadcrumb">
        <a href="/" className="hover:text-[#F43397]">Home</a>
        <ChevronRight className="w-3 h-3" />
        <a href="/checkout" className="hover:text-[#F43397]">Cart</a>
        <ChevronRight className="w-3 h-3" />
        <span className="text-gray-900 font-medium">Checkout</span>
      </nav>

      <h1
        className="text-2xl font-bold text-gray-900 mb-6"
        style={{ fontFamily: "var(--font-poppins)" }}
      >
        Secure Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT: Address Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h2 className="text-base font-bold text-gray-900 mb-5">Delivery Address</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="sm:col-span-2">
                  <label htmlFor="fullName" className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    {...register("fullName")}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#F43397] focus:ring-1 focus:ring-pink-100"
                    placeholder="Enter your full name"
                    aria-describedby={errors.fullName ? "fullName-error" : undefined}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" className="text-xs text-red-500 mt-1">{errors.fullName.message}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Phone Number *
                  </label>
                  <div className="flex">
                    <span className="border border-r-0 border-gray-200 rounded-l-xl px-3 py-3 text-sm text-gray-500 bg-gray-50">+91</span>
                    <input
                      id="phone"
                      {...register("phone")}
                      className="flex-1 border border-gray-200 rounded-r-xl px-4 py-3 text-sm focus:outline-none focus:border-[#F43397]"
                      placeholder="10-digit mobile number"
                      maxLength={10}
                    />
                  </div>
                  {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
                </div>

                {/* PIN Code */}
                <div>
                  <label htmlFor="pinCode" className="block text-xs font-semibold text-gray-700 mb-1.5">
                    PIN Code *
                  </label>
                  <input
                    id="pinCode"
                    {...register("pinCode")}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#F43397]"
                    placeholder="6-digit PIN"
                    maxLength={6}
                  />
                  {errors.pinCode && <p className="text-xs text-red-500 mt-1">{errors.pinCode.message}</p>}
                </div>

                {/* Address Line 1 */}
                <div className="sm:col-span-2">
                  <label htmlFor="address1" className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Address Line 1 *
                  </label>
                  <input
                    id="address1"
                    {...register("address1")}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#F43397]"
                    placeholder="House/Flat No., Building, Street"
                  />
                  {errors.address1 && <p className="text-xs text-red-500 mt-1">{errors.address1.message}</p>}
                </div>

                {/* Address Line 2 */}
                <div className="sm:col-span-2">
                  <label htmlFor="address2" className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Landmark / Address Line 2
                  </label>
                  <input
                    id="address2"
                    {...register("address2")}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#F43397]"
                    placeholder="Nearby landmark (optional)"
                  />
                </div>

                {/* City */}
                <div>
                  <label htmlFor="city" className="block text-xs font-semibold text-gray-700 mb-1.5">
                    City *
                  </label>
                  <input
                    id="city"
                    {...register("city")}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#F43397]"
                    placeholder="City"
                  />
                  {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city.message}</p>}
                </div>

                {/* State */}
                <div>
                  <label htmlFor="state" className="block text-xs font-semibold text-gray-700 mb-1.5">
                    State *
                  </label>
                  <select
                    id="state"
                    {...register("state")}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#F43397] bg-white"
                  >
                    <option value="">Select State</option>
                    {INDIAN_STATES.map((state) => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                  {errors.state && <p className="text-xs text-red-500 mt-1">{errors.state.message}</p>}
                </div>
              </div>
            </div>

            {/* DigiPIN Section - Feature 6 */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-base font-bold text-gray-900">Kavach Saathi DigiPIN</h2>
                <span className="text-[10px] bg-[#F43397] text-white px-2 py-0.5 rounded-full font-bold">NEW</span>
              </div>
              <p className="text-xs text-gray-500 mb-4">
                Enable location for 10-meter precise delivery. Prevents wrong-address returns and delivery failures.
              </p>
              <DigiPinButton
                onPinDetected={handleDigiPinDetected}
                currentPin={watch("pinCode")}
              />
            </div>

            {/* Place order button (mobile - above summary) */}
            <div className="lg:hidden">
              <motion.button
                type="submit"
                disabled={isPlacingOrder}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-[#F43397] text-white font-bold rounded-xl hover:bg-[#E91E76] transition-colors disabled:opacity-70 flex items-center justify-center gap-2 shadow-lg shadow-pink-200"
                aria-label="Place order"
              >
                {isPlacingOrder ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Placing Order...
                  </>
                ) : (
                  "Place Order →"
                )}
              </motion.button>
            </div>
          </form>
        </div>

        {/* RIGHT: Order Summary */}
        <div className="lg:col-span-1">
          <OrderSummary
            paymentMethod={paymentMethod}
            onPaymentChange={setPaymentMethod}
          />
          <div className="mt-4 hidden lg:block">
            <motion.button
              onClick={handleSubmit(onSubmit)}
              disabled={isPlacingOrder}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-[#F43397] text-white font-bold rounded-xl hover:bg-[#E91E76] transition-colors disabled:opacity-70 flex items-center justify-center gap-2 shadow-lg shadow-pink-200"
              aria-label="Place order"
            >
              {isPlacingOrder ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Placing Order...
                </>
              ) : (
                "Place Order →"
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
