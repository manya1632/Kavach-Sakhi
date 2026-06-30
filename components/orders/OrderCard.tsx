"use client";

import Image from "next/image";
import Link from "next/link";
import { Order } from "@/lib/mockData";
import { ChevronRight, RotateCcw, Package, Truck, CheckCircle, XCircle } from "lucide-react";

interface OrderCardProps {
  order: Order;
  onReturnClick: (order: Order) => void;
}

const statusConfig = {
  delivered: { label: "Delivered", color: "text-green-700 bg-green-100", icon: CheckCircle },
  shipped: { label: "Shipped", color: "text-blue-700 bg-blue-100", icon: Truck },
  processing: { label: "Processing", color: "text-amber-700 bg-amber-100", icon: Package },
  cancelled: { label: "Cancelled", color: "text-red-700 bg-red-100", icon: XCircle },
};

export default function OrderCard({ order, onReturnClick }: OrderCardProps) {
  const status = statusConfig[order.status];
  const StatusIcon = status.icon;

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-4 flex gap-4 items-start">
        {/* Product image */}
        <Image
          src={order.productImage}
          alt={order.productName}
          width={72}
          height={72}
          className="rounded-lg object-cover flex-shrink-0 border border-gray-100"
          unoptimized
        />

        {/* Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <p className="text-sm font-semibold text-gray-900 line-clamp-2">{order.productName}</p>
            <Link href={`/product/${order.productId}`} className="text-[#F43397] flex-shrink-0">
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <p className="text-[11px] text-gray-500 mb-2">
            Order #{order.id} • {order.date}
          </p>

          <div className="flex items-center gap-3 flex-wrap">
            <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${status.color}`}>
              <StatusIcon className="w-3 h-3" />
              {status.label}
            </span>
            <span className="text-sm font-bold text-[#F43397]">₹{order.total}</span>
            {order.status === "delivered" && (
              <span className="text-[11px] text-gray-500">Delivered {order.deliveryDate}</span>
            )}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="border-t border-gray-100 px-4 py-3 bg-gray-50 flex gap-3">
        <Link
          href={`/product/${order.productId}`}
          className="flex-1 text-center text-xs font-semibold text-gray-700 border border-gray-300 py-2 rounded-lg hover:bg-white transition-colors"
        >
          Buy Again
        </Link>
        {order.status === "delivered" && (
          <button
            onClick={() => onReturnClick(order)}
            className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold text-[#F43397] border border-[#F43397] py-2 rounded-lg hover:bg-pink-50 transition-colors"
            aria-label={`Return or replace ${order.productName}`}
          >
            <RotateCcw className="w-3 h-3" />
            Return / Replace
          </button>
        )}
        {order.status === "shipped" && (
          <button className="flex-1 text-center text-xs font-semibold text-blue-700 border border-blue-300 py-2 rounded-lg hover:bg-blue-50 transition-colors">
            Track Order
          </button>
        )}
      </div>
    </div>
  );
}
