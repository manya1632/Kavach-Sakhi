"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, PlusSquare, Package, ShoppingBag,
  CreditCard, RotateCcw, BarChart2, HelpCircle, LogOut
} from "lucide-react";
import { useUserStore } from "@/lib/store";
import { useRouter } from "next/navigation";

const menuItems = [
  { label: "Dashboard", href: "/seller/dashboard", icon: LayoutDashboard },
  { label: "Add Product", href: "/seller/add-product", icon: PlusSquare, highlight: true },
  { label: "Manage Inventory", href: "/seller/dashboard", icon: Package },
  { label: "Orders", href: "/seller/dashboard", icon: ShoppingBag },
  { label: "Payments", href: "/seller/dashboard", icon: CreditCard },
  { label: "Returns", href: "/seller/dashboard", icon: RotateCcw },
  { label: "Analytics", href: "/seller/dashboard", icon: BarChart2 },
  { label: "Help", href: "/seller/dashboard", icon: HelpCircle },
];

export default function SellerSidebar() {
  const pathname = usePathname();
  const { logout } = useUserStore();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <aside className="w-56 flex-shrink-0 hidden md:flex flex-col bg-white border-r border-gray-200 min-h-screen sticky top-0">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-gray-100">
        <Link href="/seller/dashboard">
          <span className="text-xl font-bold text-[#F43397] italic" style={{ fontFamily: "var(--font-poppins)" }}>
            meesho
          </span>
          <span className="text-xs text-gray-500 font-medium ml-1.5 bg-gray-100 px-2 py-0.5 rounded">seller</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    item.highlight
                      ? isActive || pathname === "/seller/add-product"
                        ? "bg-[#F43397] text-white"
                        : "bg-[#FCE7F3] text-[#F43397] hover:bg-[#F43397] hover:text-white"
                      : isActive
                      ? "bg-gray-100 text-gray-900"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                  aria-label={item.label}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-gray-100">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors"
          aria-label="Logout"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </aside>
  );
}
