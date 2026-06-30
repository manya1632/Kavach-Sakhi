"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, X, Send, Volume2, VolumeX, RotateCcw } from "lucide-react";
import { useAIStore } from "@/lib/store";
import { getAIResponse, QUICK_QUESTIONS } from "@/lib/aiResponses";
import { speakHindi, stopSpeech, isSpeechSupported } from "@/lib/hindiVoice";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

export default function AISaathiChatWidget() {
  const { chatOpen, setChatOpen, chatMessages, addMessage, clearMessages } = useAIStore();
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [feedbackShown, setFeedbackShown] = useState(false);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isTyping]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    addMessage("user", text);
    setInputText("");
    setIsTyping(true);

    // Simulate AI thinking delay
    await new Promise((res) => setTimeout(res, 1200));

    const response = getAIResponse(text);
    setIsTyping(false);
    addMessage("ai", response.response);

    if (voiceEnabled && isSpeechSupported()) {
      speakHindi(response.speakText);
    }

    // Show feedback form after 2 AI responses
    if (chatMessages.filter((m) => m.role === "ai").length >= 1) {
      setTimeout(() => setFeedbackShown(true), 2000);
    }
  };

  const handleQuickQuestion = (q: string) => sendMessage(q);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputText);
  };

  const handleFeedbackSubmit = () => {
    setFeedbackSubmitted(true);
    setTimeout(() => setFeedbackShown(false), 3000);
  };

  return (
    <>
      {/* Floating button */}
      <AnimatePresence>
        {!chatOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setChatOpen(true)}
            className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-1 group"
            aria-label="Open AI Saathi chat"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-14 h-14 bg-[#F43397] rounded-full shadow-xl flex items-center justify-center"
            >
              <Shield className="w-6 h-6 text-white" />
            </motion.div>
            <span className="bg-gray-900 text-white text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
              AI Saathi
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat widget */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-6 right-6 z-50 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden"
            style={{ maxHeight: "85vh" }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#F43397] to-[#E91E76] px-4 py-3 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Shield className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-white text-sm font-bold">Kavach Saathi AI</p>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-white/80 text-[10px]">Online • Hindi/English</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => { setVoiceEnabled(!voiceEnabled); if (voiceEnabled) stopSpeech(); }}
                  className="w-7 h-7 rounded-full hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                  aria-label={voiceEnabled ? "Disable voice" : "Enable voice"}
                >
                  {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => clearMessages()}
                  className="w-7 h-7 rounded-full hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                  aria-label="Clear chat"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => { setChatOpen(false); stopSpeech(); }}
                  className="w-7 h-7 rounded-full hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                  aria-label="Close chat"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0 bg-gray-50">
              {chatMessages.length === 0 && (
                <div className="text-center py-6">
                  <div className="w-16 h-16 bg-pink-50 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Shield className="w-8 h-8 text-[#F43397]" />
                  </div>
                  <p className="text-sm font-semibold text-gray-800">Namaste! Main Kavach Saathi hoon</p>
                  <p className="text-xs text-gray-500 mt-1">Size, fabric, delivery ya return ke baare mein poochhein 😊</p>
                </div>
              )}

              {chatMessages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "ai" && (
                    <div className="w-7 h-7 bg-[#F43397] rounded-full flex items-center justify-center mr-2 flex-shrink-0 mt-0.5">
                      <Shield className="w-3.5 h-3.5 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] px-3 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-[#F43397] text-white rounded-br-sm"
                        : "bg-white text-gray-800 shadow-sm border border-gray-100 rounded-bl-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2"
                >
                  <div className="w-7 h-7 bg-[#F43397] rounded-full flex items-center justify-center flex-shrink-0">
                    <Shield className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div className="bg-white border border-gray-100 px-3 py-2.5 rounded-2xl rounded-bl-sm shadow-sm flex items-center gap-1">
                    <LoadingSpinner size="sm" />
                    <span className="text-xs text-gray-500 ml-1">Kavach Saathi typing...</span>
                  </div>
                </motion.div>
              )}

              {/* Learning loop feedback */}
              <AnimatePresence>
                {feedbackShown && !feedbackSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="bg-purple-50 border border-purple-100 rounded-xl p-3"
                  >
                    <p className="text-xs font-semibold text-[#501049] mb-2">Was this helpful?</p>
                    <div className="flex gap-2">
                      {["👍 Yes, helpful!", "👎 Needs improvement"].map((option) => (
                        <button
                          key={option}
                          onClick={handleFeedbackSubmit}
                          className="flex-1 text-[11px] py-1.5 rounded-lg border border-purple-200 text-[#501049] hover:bg-purple-100 transition-colors font-medium"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
                {feedbackSubmitted && feedbackShown && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-green-50 border border-green-100 rounded-xl p-3 text-center"
                  >
                    <p className="text-xs text-green-700 font-medium">
                      ✨ AI is learning from your feedback... Agle baar better suggest karungi!
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div ref={messagesEndRef} />
            </div>

            {/* Quick questions */}
            {chatMessages.length === 0 && (
              <div className="px-4 py-2 flex gap-2 overflow-x-auto no-scrollbar flex-shrink-0 bg-gray-50 border-t border-gray-100">
                {QUICK_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    onClick={() => handleQuickQuestion(q)}
                    className="flex-shrink-0 text-[11px] bg-white border border-pink-200 text-[#F43397] px-2.5 py-1.5 rounded-full hover:bg-[#FCE7F3] transition-colors font-medium"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-3 border-t border-gray-100 flex gap-2 bg-white flex-shrink-0">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Size, fabric, delivery poochhein..."
                className="flex-1 text-sm border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#F43397] focus:ring-1 focus:ring-pink-100"
                aria-label="Type your question"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="w-9 h-9 bg-[#F43397] rounded-xl flex items-center justify-center text-white disabled:opacity-50 hover:bg-[#E91E76] transition-colors"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
