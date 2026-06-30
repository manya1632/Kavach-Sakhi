"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Package, Shield } from "lucide-react";
import { ORDERS, Order } from "@/lib/mockData";
import OrderCard from "@/components/orders/OrderCard";
import ReturnVerifierModal from "@/components/orders/ReturnVerifierModal";
import { KavachBadge } from "@/components/common/KavachBadge";

export default function OrdersPage() {
  const [returnOrder, setReturnOrder] = useState<Order | null>(null);
  const [activeFilter, setActiveFilter] = useState<"all" | "delivered" | "shipped" | "processing">("all");

  const filteredOrders = ORDERS.filter(
    (o) => activeFilter === "all" || o.status === activeFilter
  );

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1
            className="text-2xl font-bold text-gray-900"
            style={{ fontFamily: "var(--font-poppins)" }}
          >
            My Orders
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">{ORDERS.length} orders total</p>
        </div>
        <KavachBadge size="sm" label="AI-protected returns" />
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6 bg-gray-100 rounded-xl p-1 overflow-x-auto no-scrollbar">
        {[
          { key: "all", label: "All Orders" },
          { key: "delivered", label: "Delivered" },
          { key: "shipped", label: "Shipped" },
          { key: "processing", label: "Processing" },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setActiveFilter(key as typeof activeFilter)}
            className={`flex-1 whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeFilter === key
                ? "bg-white text-[#F43397] shadow-sm font-semibold"
                : "text-gray-600 hover:text-gray-900"
            }`}
            aria-pressed={activeFilter === key}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Kavach Return info banner */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 bg-purple-50 border border-purple-100 rounded-xl p-4 mb-6"
      >
        <Shield className="w-5 h-5 text-[#501049] flex-shrink-0" />
        <div>
          <p className="text-sm font-semibold text-[#501049]">Kavach Saathi Return Verifier</p>
          <p className="text-xs text-gray-600 mt-0.5">
            For delivered orders, click &quot;Return / Replace&quot; and upload a 15-second video. AI verifies your return instantly.
          </p>
        </div>
      </motion.div>

      {/* Orders list */}
      {filteredOrders.length > 0 ? (
        <div className="space-y-4">
          {filteredOrders.map((order, i) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <OrderCard
                order={order}
                onReturnClick={(order) => setReturnOrder(order)}
              />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-gray-400" />
          </div>
          <p className="font-semibold text-gray-800 mb-1">No orders found</p>
          <p className="text-sm text-gray-500">No {activeFilter !== "all" ? activeFilter : ""} orders yet</p>
        </div>
      )}

      {/* Return Verifier Modal - Feature 7 */}
      {returnOrder && (
        <ReturnVerifierModal
          order={returnOrder}
          onClose={() => setReturnOrder(null)}
        />
      )}
    </div>
  );
}
