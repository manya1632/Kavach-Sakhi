"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Shield, Upload, Video, CheckCircle, AlertTriangle, Camera } from "lucide-react";
import { generateReturnResult, ReturnResult } from "@/lib/returnVerifier";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { Order } from "@/lib/mockData";

interface ReturnVerifierModalProps {
  order: Order | null;
  onClose: () => void;
}

type Step = "welcome" | "upload" | "analyzing" | "result";

export default function ReturnVerifierModal({ order, onClose }: ReturnVerifierModalProps) {
  const [step, setStep] = useState<Step>("welcome");
  const [result, setResult] = useState<ReturnResult | null>(null);
  const [recording, setRecording] = useState(false);
  const [recordingProgress, setRecordingProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!order) return null;

  const handleStartUpload = () => setStep("upload");

  const handleFileUpload = () => {
    setStep("analyzing");
    startAnalysis();
  };

  const handleRecordNow = () => {
    setRecording(true);
    let progress = 0;
    const timer = setInterval(() => {
      progress += 20;
      setRecordingProgress(progress);
      if (progress >= 100) {
        clearInterval(timer);
        setRecording(false);
        setStep("analyzing");
        startAnalysis();
      }
    }, 1000);
  };

  const startAnalysis = () => {
    setTimeout(() => {
      const res = generateReturnResult();
      setResult(res);
      setStep("result");
    }, 3500);
  };

  const CheckIcon = ({ passed }: { passed: boolean | null }) => {
    if (passed === null) return <span className="text-gray-400 text-sm">⏳</span>;
    return passed ? (
      <CheckCircle className="w-4 h-4 text-green-500" />
    ) : (
      <AlertTriangle className="w-4 h-4 text-red-500" />
    );
  };

  return (
    <AnimatePresence>
      {order && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Return Verifier"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#501049] to-[#F43397] px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-white" />
                <div>
                  <p className="text-white font-bold text-sm">Kavach Saathi Return Verifier</p>
                  <p className="text-white/70 text-[10px]">AI-powered return authentication</p>
                </div>
              </div>
              <button onClick={onClose} className="text-white/80 hover:text-white transition-colors" aria-label="Close">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {/* Step indicators */}
              <div className="flex items-center gap-2 mb-6">
                {["welcome", "upload", "analyzing", "result"].map((s, i) => (
                  <div key={s} className="flex items-center gap-2 flex-1">
                    <div className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0 transition-all ${
                      step === s ? "bg-[#F43397] text-white" :
                      ["welcome", "upload", "analyzing", "result"].indexOf(step) > i ? "bg-green-500 text-white" :
                      "bg-gray-200 text-gray-500"
                    }`}>
                      {["welcome", "upload", "analyzing", "result"].indexOf(step) > i ? "✓" : i + 1}
                    </div>
                    {i < 3 && <div className={`flex-1 h-0.5 ${["welcome", "upload", "analyzing", "result"].indexOf(step) > i ? "bg-green-400" : "bg-gray-200"}`} />}
                  </div>
                ))}
              </div>

              {/* STEP: Welcome */}
              {step === "welcome" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <div className="text-center mb-5">
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Video className="w-8 h-8 text-[#501049]" />
                    </div>
                    <h3 className="font-bold text-gray-900 text-base mb-1">Return Request Verification</h3>
                    <p className="text-sm text-[#501049] font-medium">Returning: {order.productName}</p>
                  </div>
                  <div className="bg-purple-50 border border-purple-100 rounded-xl p-4 mb-5">
                    <p className="text-sm text-[#501049] font-semibold mb-2">🙏 Sunita didi, namaste!</p>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      Return ke liye hum aapka <strong>15-second video</strong> chahiye. Video mein dikhao:
                    </p>
                    <ul className="mt-2 space-y-1">
                      {["📦 Original packaging", "🏷️ Product tag (clearly visible)", "👗 The actual kurta / product", "🔍 No visible wear or damage"].map((item) => (
                        <li key={item} className="text-xs text-gray-600 flex items-center gap-1.5">
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={handleStartUpload}
                    className="w-full py-3.5 bg-[#F43397] text-white font-semibold rounded-xl hover:bg-[#E91E76] transition-colors"
                    aria-label="Start video upload"
                  >
                    Start Video Upload →
                  </button>
                </motion.div>
              )}

              {/* STEP: Upload */}
              {step === "upload" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <h3 className="font-bold text-gray-900 text-base mb-4">Upload Return Video</h3>

                  {/* Upload zone */}
                  <div
                    className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center mb-4 cursor-pointer hover:border-[#F43397] hover:bg-pink-50 transition-all"
                    onClick={() => fileInputRef.current?.click()}
                    role="button"
                    aria-label="Upload video file"
                  >
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm font-medium text-gray-600">Click to upload video</p>
                    <p className="text-xs text-gray-400 mt-1">MP4, WebM, MOV • Max 50MB</p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".mp4,.webm,.mov,video/*"
                      className="hidden"
                      onChange={handleFileUpload}
                      aria-label="Select video file"
                    />
                  </div>

                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex-1 h-px bg-gray-200" />
                    <span className="text-xs text-gray-400">OR</span>
                    <div className="flex-1 h-px bg-gray-200" />
                  </div>

                  {/* Record button */}
                  {!recording ? (
                    <button
                      onClick={handleRecordNow}
                      className="w-full py-3.5 border-2 border-[#F43397] text-[#F43397] font-semibold rounded-xl hover:bg-pink-50 transition-colors flex items-center justify-center gap-2"
                      aria-label="Record video now"
                    >
                      <Camera className="w-4 h-4" />
                      Record Now (5 seconds demo)
                    </button>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#F43397] font-medium flex items-center gap-2">
                          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                          Recording...
                        </span>
                        <span className="text-gray-500">{recordingProgress / 20}s / 5s</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <motion.div
                          className="bg-[#F43397] h-2 rounded-full"
                          animate={{ width: `${recordingProgress}%` }}
                        />
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* STEP: Analyzing */}
              {step === "analyzing" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-6"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-16 h-16 bg-pink-50 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <Shield className="w-8 h-8 text-[#F43397]" />
                  </motion.div>
                  <p className="font-bold text-gray-900 mb-2">AI is analyzing your video...</p>
                  <p className="text-sm text-gray-500 mb-5">Checking tag, packaging, and product condition</p>
                  <div className="space-y-2">
                    {["Scanning product tag...", "Verifying original packaging...", "Checking for wear & damage...", "Calculating confidence score..."].map((item, i) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.7 }}
                        className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg"
                      >
                        <LoadingSpinner size="sm" />
                        {item}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* STEP: Result */}
              {step === "result" && result && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  {/* Result header */}
                  <div
                    className="rounded-xl p-4 mb-4 border"
                    style={{ backgroundColor: result.bgColor, borderColor: result.borderColor }}
                  >
                    <h3 className="font-bold text-lg mb-1" style={{ color: result.color }}>
                      {result.title}
                    </h3>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <motion.div
                          className="h-2 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${result.confidence}%` }}
                          transition={{ duration: 1, delay: 0.3 }}
                          style={{ backgroundColor: result.color }}
                        />
                      </div>
                      <span className="text-sm font-bold" style={{ color: result.color }}>
                        {result.confidence}%
                      </span>
                    </div>
                    <p className="text-xs font-medium text-gray-500 mb-1">Confidence Score</p>

                    {/* Checks */}
                    <div className="grid grid-cols-3 gap-2 mt-3">
                      {[
                        { label: "Product Tag", value: result.checks.tag },
                        { label: "Packaging", value: result.checks.packaging },
                        { label: "No Wear", value: result.checks.noWear },
                      ].map(({ label, value }) => (
                        <div key={label} className="bg-white/60 rounded-lg p-2 text-center">
                          <CheckIcon passed={value} />
                          <p className="text-[10px] text-gray-600 mt-1">{label}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Hindi message */}
                  <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 mb-4">
                    <p className="text-sm text-amber-800 font-medium">🙏 {result.hindiMessage}</p>
                  </div>

                  {result.badgeEarned && (
                    <div className="bg-green-50 border border-green-200 rounded-xl p-3 mb-4 flex items-center gap-2">
                      <span className="text-xl">🏅</span>
                      <div>
                        <p className="text-xs font-bold text-green-800">Badge Earned!</p>
                        <p className="text-xs text-green-700">{result.badgeEarned}</p>
                      </div>
                    </div>
                  )}

                  <button
                    className="w-full py-3.5 text-white font-semibold rounded-xl transition-colors"
                    style={{ backgroundColor: result.color }}
                    onClick={onClose}
                    aria-label={result.actionLabel}
                  >
                    {result.actionLabel} →
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
