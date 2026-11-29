"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Sparkles,
  Calendar as CalendarIcon,
  Clock,
  Users,
  MessageCircle,
  CheckCircle2,
  Trees,
  Heart,
  GlassWater,
  Copy,
  Check,
} from "lucide-react";
import confetti from "canvas-confetti";
import { ReservationData } from "@/types";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [formData, setFormData] = useState<ReservationData>({
    fullName: "",
    phone: "",
    guests: "2 Guests",
    date: new Date().toISOString().split("T")[0],
    timeSlot: "Afternoon High Tea (3:30 PM)",
    seatingArea: "conservatory",
    occasion: "Romantic Date / High Tea",
    specialRequests: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [reservationCode, setReservationCode] = useState("");
  const [copiedCode, setCopiedCode] = useState(false);

  const guestOptions = [
    "1 Guest",
    "2 Guests",
    "3 Guests",
    "4 Guests",
    "5-6 Guests",
    "7-10 Guests",
    "12+ Group / Party",
  ];

  const timeSlots = [
    "11:30 AM (Morning Brew & Bakes)",
    "1:30 PM (European Lunch)",
    "3:30 PM (Royal High Tea)",
    "5:00 PM (Sunset High Tea)",
    "7:00 PM (Candlelight Dinner)",
    "8:30 PM (Late Parisian Dinner)",
  ];

  const seatingOptions = [
    {
      id: "conservatory",
      title: "Glass Conservatory",
      desc: "Under the rose ceiling & chandeliers",
      icon: Sparkles,
    },
    {
      id: "garden",
      title: "Santushti Garden Patio",
      desc: "Al fresco under the trees & fairy lights",
      icon: Trees,
    },
    {
      id: "rose-lounge",
      title: "Pink Rose Lounge",
      desc: "Plush velvet booth seating",
      icon: Heart,
    },
  ];

  const occasions = [
    "Romantic Date / High Tea",
    "Birthday Celebration",
    "Anniversary",
    "Friends & Family Reunion",
    "Casual Dining & Coffee",
    "Business / Diplomacy Meeting",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.phone.trim()) {
      alert("Please provide your name and contact phone number.");
      return;
    }

    // Generate unique confirmation voucher code
    const code = "CDF-" + Math.floor(100000 + Math.random() * 900000);
    setReservationCode(code);
    setIsSubmitted(true);

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#E49B9B", "#5B7563", "#D4A373", "#F3D8D0"],
      });
    } catch {
      // ignore in environments where canvas may not be available
    }

    // Build pre-filled WhatsApp link
    const seatingAreaTitle =
      formData.seatingArea === "conservatory"
        ? "Glass Rose Conservatory"
        : formData.seatingArea === "garden"
        ? "Santushti Garden Patio"
        : "Pink Rose Lounge";

    const text = `🌸 *NEW TABLE RESERVATION — CAFÉ DE FLORA* 🌸
*Ref Code:* ${code}

• *Name:* ${formData.fullName}
• *Phone:* ${formData.phone}
• *Party Size:* ${formData.guests}
• *Date:* ${formData.date}
• *Time Slot:* ${formData.timeSlot}
• *Preferred Seating:* ${seatingAreaTitle}
• *Occasion:* ${formData.occasion}
${formData.specialRequests ? `• *Special Requests:* ${formData.specialRequests}` : ""}

_Please confirm table availability for Santushti Shopping Complex, Chanakyapuri._`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/918882927513?text=${encodedText}`;

    // Open WhatsApp in new tab after 600ms
    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
    }, 600);
  };

  const copyRefCode = () => {
    navigator.clipboard.writeText(reservationCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const resetAndClose = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-espresso-950/80 backdrop-blur-md transition-opacity"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
            className="relative w-full max-w-2xl bg-travertine-50 rounded-3xl border border-rose-300/60 shadow-2xl overflow-hidden z-10 my-8"
          >
            {/* Header Ribbon */}
            <div className="bg-espresso-900 text-travertine-50 px-6 sm:px-8 py-6 relative">
              <button
                onClick={resetAndClose}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-travertine-200 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 text-rose-300 text-xs font-semibold uppercase tracking-widest">
                <Sparkles className="w-4 h-4" />
                Café De Flora • Chanakyapuri
              </div>
              <h3 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-travertine-50 mt-1">
                {isSubmitted ? "Table Requested via WhatsApp" : "Reserve Your Table"}
              </h3>
              <p className="text-xs sm:text-sm text-travertine-300 font-light mt-1">
                {isSubmitted
                  ? "Your booking request has been formatted for our WhatsApp concierge."
                  : "Experience Parisian conservatory dining at Santushti Shopping Complex."}
              </p>
            </div>

            {/* Form Body or Success Confirmation */}
            <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-espresso-800 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Lady Anya Sharma"
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({ ...formData, fullName: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white border border-rose-200 text-espresso-900 text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-200 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-espresso-800 mb-1.5">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white border border-rose-200 text-espresso-900 text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-200 transition-all"
                      />
                    </div>
                  </div>

                  {/* Guest Count Selector */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-espresso-800 mb-2">
                      Party Size (Guests)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {guestOptions.map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setFormData({ ...formData, guests: g })}
                          className={`px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                            formData.guests === g
                              ? "bg-espresso-900 text-travertine-50 shadow-sm"
                              : "bg-white text-espresso-700 border border-rose-200 hover:border-rose-300"
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Date and Time Slot */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-espresso-800 mb-1.5">
                        Reservation Date
                      </label>
                      <input
                        type="date"
                        value={formData.date}
                        min={new Date().toISOString().split("T")[0]}
                        onChange={(e) =>
                          setFormData({ ...formData, date: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white border border-rose-200 text-espresso-900 text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-200 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-espresso-800 mb-1.5">
                        Preferred Time Slot
                      </label>
                      <select
                        value={formData.timeSlot}
                        onChange={(e) =>
                          setFormData({ ...formData, timeSlot: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white border border-rose-200 text-espresso-900 text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-200 transition-all"
                      >
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Seating Area Selection */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-espresso-800 mb-2">
                      Preferred Seating Atmosphere
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {seatingOptions.map((seat) => {
                        const Icon = seat.icon;
                        const isSelected = formData.seatingArea === seat.id;
                        return (
                          <div
                            key={seat.id}
                            onClick={() =>
                              setFormData({
                                ...formData,
                                seatingArea: seat.id as ReservationData["seatingArea"],
                              })
                            }
                            className={`p-3.5 rounded-2xl cursor-pointer transition-all border text-left ${
                              isSelected
                                ? "bg-rose-100/90 border-rose-400 shadow-sm"
                                : "bg-white border-rose-200/80 hover:border-rose-300"
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1.5">
                              <Icon
                                className={`w-4 h-4 ${
                                  isSelected ? "text-rose-600" : "text-sage-600"
                                }`}
                              />
                              <span
                                className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                                  isSelected
                                    ? "border-rose-600 bg-rose-600"
                                    : "border-gray-300"
                                }`}
                              >
                                {isSelected && (
                                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                                )}
                              </span>
                            </div>
                            <p className="text-xs font-bold text-espresso-900">{seat.title}</p>
                            <p className="text-[10px] text-espresso-600 mt-0.5 leading-snug">
                              {seat.desc}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Occasion */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-espresso-800 mb-1.5">
                      Dining Occasion
                    </label>
                    <select
                      value={formData.occasion}
                      onChange={(e) =>
                        setFormData({ ...formData, occasion: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white border border-rose-200 text-espresso-900 text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-200 transition-all"
                    >
                      {occasions.map((occ) => (
                        <option key={occ} value={occ}>
                          {occ}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-espresso-800 mb-1.5">
                      Special Requests / Dietary Notes (Optional)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Celebrating an anniversary, please arrange floral table petals or eggless desserts."
                      value={formData.specialRequests}
                      onChange={(e) =>
                        setFormData({ ...formData, specialRequests: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-rose-200 text-espresso-900 text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-200 transition-all"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 rounded-full bg-espresso-900 text-travertine-50 text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-3 border border-rose-300/40 shadow-rose-elevated"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-400" />
                      <span>Send Reservation to WhatsApp Concierge</span>
                    </motion.button>
                    <p className="text-[11px] text-center text-espresso-500 mt-2">
                      Connects directly to Café De Flora concierge (+91 88829 27513) for instant seat confirmation.
                    </p>
                  </div>
                </form>
              ) : (
                /* Success Confirmation Voucher */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center py-4"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-100 mx-auto flex items-center justify-center text-emerald-600 shadow-inner">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-editorial text-3xl font-bold text-espresso-900">
                      Merci Beaucoup, {formData.fullName}!
                    </h4>
                    <p className="text-sm text-espresso-700 max-w-md mx-auto">
                      Your booking request was generated and dispatched to our official WhatsApp concierge.
                    </p>
                  </div>

                  {/* Voucher Card */}
                  <div className="p-5 rounded-2xl bg-white border border-rose-200 shadow-sm text-left space-y-3 max-w-md mx-auto">
                    <div className="flex items-center justify-between border-b border-rose-100 pb-3">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-sage-600 tracking-wider">
                          Reservation Reference
                        </span>
                        <p className="font-mono text-lg font-bold text-espresso-900">
                          {reservationCode}
                        </p>
                      </div>
                      <button
                        onClick={copyRefCode}
                        className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-espresso-800 flex items-center gap-1.5 transition-colors"
                      >
                        {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedCode ? "Copied" : "Copy"}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs text-espresso-700">
                      <div>
                        <span className="text-[10px] text-espresso-400 uppercase font-semibold block">
                          Date & Slot
                        </span>
                        <strong>{formData.date}</strong> ({formData.timeSlot.split(" ")[0]})
                      </div>
                      <div>
                        <span className="text-[10px] text-espresso-400 uppercase font-semibold block">
                          Party Size
                        </span>
                        <strong>{formData.guests}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-espresso-400 uppercase font-semibold block">
                          Atmosphere
                        </span>
                        <strong className="capitalize">{formData.seatingArea}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-espresso-400 uppercase font-semibold block">
                          Location
                        </span>
                        <strong>Santushti Complex</strong>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={`https://wa.me/918882927513`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-6 py-3 rounded-full bg-emerald-600 text-white text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 shadow-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Open WhatsApp Chat Again</span>
                    </a>

                    <button
                      onClick={resetAndClose}
                      className="w-full sm:w-auto px-6 py-3 rounded-full bg-espresso-900 text-travertine-50 text-xs uppercase tracking-widest font-semibold"
                    >
                      Return to Website
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
