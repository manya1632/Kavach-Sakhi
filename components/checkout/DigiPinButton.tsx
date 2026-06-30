"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, CheckCircle, AlertTriangle } from "lucide-react";
import { getDigiPin, validatePin } from "@/lib/digipinLookup";
import { useAIStore } from "@/lib/store";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

interface DigiPinButtonProps {
  onPinDetected: (pin: string) => void;
  currentPin?: string;
}

export default function DigiPinButton({ onPinDetected, currentPin }: DigiPinButtonProps) {
  const [loading, setLoading] = useState(false);
  const [detected, setDetected] = useState(false);
  const [pinWarning, setPinWarning] = useState<string | null>(null);
  const { digiPinDetected, setDigiPinDetected, detectedLocation, setDetectedLocation } = useAIStore();

  const handleGetDigiPin = async () => {
    setLoading(true);
    try {
      const result = await getDigiPin();
      setDetected(true);
      setDigiPinDetected(true);
      setDetectedLocation(`${result.city}, ${result.state}`);
      onPinDetected(result.pinCode);
    } catch {
      console.error("DigiPIN detection failed");
    } finally {
      setLoading(false);
    }
  };

  // Check PIN mismatch when currentPin changes
  const checkPinMismatch = (pin: string) => {
    if (!detected || pin.length < 6) { setPinWarning(null); return; }
    const result = validatePin(pin, "Bilaspur");
    if (!result.isValid) {
      setPinWarning(result.message || null);
    } else {
      setPinWarning(null);
    }
  };

  const handleAutoCorrect = () => {
    onPinDetected("495001");
    setPinWarning(null);
  };

  return (
    <div className="space-y-3">
      {/* Big DigiPIN button */}
      <motion.button
        type="button"
        onClick={handleGetDigiPin}
        disabled={loading}
        whileTap={{ scale: 0.98 }}
        className="w-full flex items-center justify-center gap-3 py-4 px-6 bg-[#F43397] text-white rounded-xl font-semibold text-sm hover:bg-[#E91E76] transition-colors disabled:opacity-70 shadow-lg shadow-pink-200"
        aria-label="Enable current location and get DigiPIN"
      >
        {loading ? (
          <>
            <LoadingSpinner size="sm" color="white" />
            <span>Detecting your location...</span>
          </>
        ) : (
          <>
            <MapPin className="w-5 h-5" />
            <span>ENABLE CURRENT LOCATION & GET DIGIPIN</span>
          </>
        )}
      </motion.button>

      {/* Detected location box */}
      <AnimatePresence>
        {detected && !loading && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-green-50 border border-green-200 rounded-xl p-4"
          >
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-green-800">Location Detected Successfully!</p>
                <p className="text-sm text-green-700 mt-1">
                  📍 <strong>Bilaspur, Chhattisgarh</strong>
                </p>
                <p className="text-sm text-green-700">
                  🔐 DigiPIN: <strong className="font-mono tracking-wider">4F8-K5J-L9X</strong>
                  <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">10-meter precision</span>
                </p>
                <p className="text-xs text-green-600 mt-1.5">
                  ✅ PIN code auto-filled: 495001 • Free delivery available
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PIN mismatch warning */}
      <AnimatePresence>
        {pinWarning && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="bg-amber-50 border border-amber-200 rounded-xl p-4"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-amber-800 font-medium">{pinWarning}</p>
                <div className="flex gap-2 mt-3">
                  <button
                    type="button"
                    onClick={handleAutoCorrect}
                    className="px-4 py-2 bg-[#F43397] text-white text-xs font-semibold rounded-lg hover:bg-[#E91E76] transition-colors"
                  >
                    Auto-correct ✓
                  </button>
                  <button
                    type="button"
                    onClick={() => setPinWarning(null)}
                    className="px-4 py-2 border border-gray-300 text-gray-600 text-xs font-medium rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Keep as is
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
