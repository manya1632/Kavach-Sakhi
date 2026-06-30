"use client";

import Image from "next/image";
import { useCartStore } from "@/lib/store";
import { ShoppingBag } from "lucide-react";
import { KavachBadge } from "@/components/common/KavachBadge";

interface OrderSummaryProps {
  paymentMethod: string;
  onPaymentChange: (method: string) => void;
}

export default function OrderSummary({ paymentMethod, onPaymentChange }: OrderSummaryProps) {
  const { items, total } = useCartStore();
  const shipping = total >= 500 ? 0 : 49;
  const grandTotal = total + shipping;

  const cartItems = items.length > 0 ? items : [
    {
      id: "demo-1",
      productId: "1",
      name: "Floral Print Cotton Kurta",
      price: 299,
      image: "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"80\" height=\"80\" viewBox=\"0 0 80 80\"><rect width=\"100%\" height=\"100%\" fill=\"%23FCE7F3\"/><circle cx=\"40\" cy=\"40\" r=\"26\" fill=\"white\" stroke=\"%23F43397\" stroke-width=\"2\" stroke-opacity=\"0.2\"/><text x=\"40\" y=\"46\" font-size=\"28\" text-anchor=\"middle\">👗</text></svg>",
      size: "M",
      quantity: 1,
      seller: "Surat Fashion Hub",
    },
  ];

  const displayTotal = items.length > 0 ? total : 299;
  const displayShipping = displayTotal >= 500 ? 0 : 0;
  const displayGrandTotal = displayTotal + displayShipping;

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden sticky top-32">
      {/* Header */}
      <div className="bg-gray-50 border-b border-gray-200 px-5 py-4">
        <h2 className="font-semibold text-gray-900 flex items-center gap-2">
          <ShoppingBag className="w-4 h-4" />
          Order Summary
          <span className="ml-auto text-xs text-gray-500 font-normal">{cartItems.length} item{cartItems.length !== 1 ? "s" : ""}</span>
        </h2>
      </div>

      <div className="p-5">
        {/* Cart items */}
        <div className="space-y-3 mb-5 max-h-60 overflow-y-auto">
          {cartItems.map((item) => (
            <div key={item.id} className="flex gap-3 items-start">
              <Image
                src={item.image}
                alt={item.name}
                width={56}
                height={56}
                className="rounded-lg object-cover flex-shrink-0 border border-gray-100"
                unoptimized
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-800 font-medium line-clamp-2 mb-0.5">{item.name}</p>
                <p className="text-[11px] text-gray-500">Size: {item.size} • Qty: {item.quantity}</p>
                <p className="text-sm font-bold text-[#F43397]">₹{item.price * item.quantity}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Price breakdown */}
        <div className="space-y-2 border-t border-gray-100 pt-4 mb-4">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Subtotal</span>
            <span>₹{displayTotal}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>Shipping</span>
            <span className="text-green-600 font-medium">{displayShipping === 0 ? "FREE" : `₹${displayShipping}`}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>Kavach Saathi Protection</span>
            <span className="text-green-600 font-medium">FREE</span>
          </div>
          <div className="flex justify-between font-bold text-gray-900 text-base border-t border-gray-200 pt-2">
            <span>Total</span>
            <span className="text-[#F43397]">₹{displayGrandTotal}</span>
          </div>
        </div>

        {/* Payment method */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-700 mb-2">Payment Method</p>
          <div className="space-y-2">
            {[
              { id: "cod", label: "Cash on Delivery", desc: "Pay when delivered" },
              { id: "upi", label: "UPI / Net Banking", desc: "PhonePe, GPay, Paytm" },
              { id: "card", label: "Credit / Debit Card", desc: "Visa, Mastercard, RuPay" },
            ].map((method) => (
              <label
                key={method.id}
                className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                  paymentMethod === method.id
                    ? "border-[#F43397] bg-pink-50"
                    : "border-gray-200 hover:border-pink-200"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value={method.id}
                  checked={paymentMethod === method.id}
                  onChange={() => onPaymentChange(method.id)}
                  className="accent-[#F43397]"
                />
                <div>
                  <p className="text-xs font-semibold text-gray-800">{method.label}</p>
                  <p className="text-[10px] text-gray-500">{method.desc}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        <KavachBadge size="sm" className="w-full justify-center mb-4" label="Order protected by Kavach Saathi AI" />

        <div className="text-[11px] text-gray-500 text-center">
          Free returns within 7 days • Secure payments
        </div>
      </div>
    </div>
  );
}
