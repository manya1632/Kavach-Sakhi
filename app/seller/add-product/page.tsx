import SellerSidebar from "@/components/seller/SellerSidebar";
import ProductUploadFlow from "@/components/seller/ProductUploadFlow";
import { KavachBadge } from "@/components/common/KavachBadge";
import { Shield } from "lucide-react";

export default function AddProductPage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <SellerSidebar />

      <main className="flex-1 p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "var(--font-poppins)" }}>
              Add New Product
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Upload photos and let Kavach Saathi AI generate your listing automatically
            </p>
          </div>
          <KavachBadge size="md" variant="plum" label="Catalog Truth Builder" />
        </div>

        {/* AI Info Banner */}
        <div className="flex items-center gap-3 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-100 rounded-xl p-4 mb-8">
          <Shield className="w-5 h-5 text-[#501049] flex-shrink-0" />
          <p className="text-sm text-[#501049]">
            <strong>Kavach Saathi Catalog Truth Builder</strong> will analyze your product photos, 
            extract accurate specs, and generate AI model shots — ensuring your listing is 100% honest and verified.
          </p>
        </div>

        {/* Upload Flow */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <ProductUploadFlow />
        </div>
      </main>
    </div>
  );
}
