"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Calendar, ArrowUp, Sparkles, X } from "lucide-react";

interface FloatingConciergeProps {
  onOpenReservation: () => void;
}

export default function FloatingConcierge({ onOpenReservation }: FloatingConciergeProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      {/* Back To Top Floating Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full glass-travertine border border-rose-300/80 shadow-rose-soft flex items-center justify-center text-espresso-900 hover:bg-rose-100 transition-colors"
            title="Back to Top"
            aria-label="Back to Top"
          >
            <ArrowUp className="w-4 h-4 text-espresso-800" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating Action Menu / WhatsApp Concierge Pill */}
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="flex items-center gap-2"
        >
          {/* Quick Reserve Floating Pill */}
          <motion.button
            onClick={onOpenReservation}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-full bg-espresso-900 text-travertine-50 text-xs font-semibold uppercase tracking-wider shadow-rose-elevated border border-rose-300/40 hover:bg-espresso-800 transition-all"
          >
            <Calendar className="w-3.5 h-3.5 text-rose-300" />
            <span>Book Table</span>
          </motion.button>

          {/* WhatsApp Direct Floating Button */}
          <motion.a
            href="https://wa.me/918882927513?text=Bonjour%20Café%20De%20Flora,%20I%20would%20like%20to%20inquire%20about%20a%20table%20reservation."
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className="relative group p-3.5 rounded-full bg-emerald-600 text-white shadow-xl flex items-center justify-center hover:bg-emerald-500 transition-all"
            title="Chat on WhatsApp (+91 88829 27513)"
          >
            {/* Pulsing ring */}
            <span className="absolute -inset-1 rounded-full bg-emerald-400 opacity-40 animate-ping pointer-events-none group-hover:opacity-70" />
            <MessageCircle className="w-6 h-6 relative z-10" />
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
}
