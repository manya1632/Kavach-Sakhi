"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  TrendingUp, Package, RotateCcw, DollarSign,
  Plus, ChevronRight, Eye, ExternalLink
} from "lucide-react";
import SellerSidebar from "@/components/seller/SellerSidebar";

const STATS = [
  { label: "Total Sales (This Month)", value: "₹2,45,890", change: "+12%", icon: TrendingUp, color: "text-green-600", bg: "bg-green-50" },
  { label: "Active Orders", value: "47", change: "+5 today", icon: Package, color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Returns", value: "12", change: "-2 this week", icon: RotateCcw, color: "text-amber-600", bg: "bg-amber-50" },
  { label: "Revenue (Net)", value: "₹2,12,450", change: "+8.5%", icon: DollarSign, color: "text-[#F43397]", bg: "bg-pink-50" },
];

const RECENT_ORDERS = [
  { id: "ORD-001", product: "Floral Kurta", buyer: "Priya S.", amount: 299, status: "Processing", date: "Today" },
  { id: "ORD-002", product: "Anarkali Set", buyer: "Meena P.", amount: 799, status: "Shipped", date: "Yesterday" },
  { id: "ORD-003", product: "Cotton Saree", buyer: "Sunita D.", amount: 499, status: "Delivered", date: "2 days ago" },
  { id: "ORD-004", product: "Palazzo Set", buyer: "Anjali K.", amount: 449, status: "Processing", date: "Today" },
  { id: "ORD-005", product: "Lehenga Set", buyer: "Ritu A.", amount: 1299, status: "Shipped", date: "Yesterday" },
];

const statusColors: Record<string, string> = {
  Processing: "bg-amber-100 text-amber-700",
  Shipped: "bg-blue-100 text-blue-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

export default function SellerDashboardPage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <SellerSidebar />

      <main className="flex-1 p-6 sm:p-8 overflow-x-hidden">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "var(--font-poppins)" }}>
              Seller Dashboard
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Welcome back! Here&apos;s what&apos;s happening with your store.
            </p>
          </div>
          <Link
            href="/seller/add-product"
            className="hidden sm:flex items-center gap-2 px-4 py-2.5 bg-[#F43397] text-white font-semibold rounded-xl hover:bg-[#E91E76] transition-colors text-sm shadow-lg shadow-pink-200"
            aria-label="Add new product"
          >
            <Plus className="w-4 h-4" />
            Add Product
          </Link>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                    {stat.change}
                  </span>
                </div>
                <p className="text-xl sm:text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Add Product CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-r from-[#F43397] to-[#E91E76] rounded-2xl p-6 mb-8 text-white flex items-center justify-between"
        >
          <div>
            <h2 className="text-lg font-bold mb-1">Add Your Next Product</h2>
            <p className="text-white/80 text-sm">
              Use Kavach Saathi AI to auto-generate listings from photos in 30 seconds.
            </p>
          </div>
          <Link
            href="/seller/add-product"
            className="flex items-center gap-2 bg-white text-[#F43397] font-bold px-5 py-3 rounded-xl hover:bg-pink-50 transition-colors text-sm flex-shrink-0 ml-4 shadow-lg"
            aria-label="Add new product"
          >
            <Plus className="w-4 h-4" />
            Add Product
            <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h2 className="font-bold text-gray-900">Recent Orders</h2>
            <button className="text-xs font-semibold text-[#F43397] hover:underline flex items-center gap-1">
              View All <ExternalLink className="w-3 h-3" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm" aria-label="Recent orders">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Order</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Product</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Buyer</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Amount</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Date</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {RECENT_ORDERS.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs text-gray-600">{order.id}</td>
                    <td className="px-4 py-4 font-medium text-gray-900">{order.product}</td>
                    <td className="px-4 py-4 text-gray-600">{order.buyer}</td>
                    <td className="px-4 py-4 font-bold text-[#F43397]">₹{order.amount}</td>
                    <td className="px-4 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColors[order.status] || ""}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-gray-500 text-xs">{order.date}</td>
                    <td className="px-4 py-4">
                      <button className="text-gray-400 hover:text-gray-600" aria-label="View order">
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
