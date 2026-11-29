"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  MapPin,
  Clock,
  Navigation,
  Phone,
  MessageCircle,
  Copy,
  Check,
  Car,
  Compass,
  Train,
  ExternalLink,
} from "lucide-react";
import InstagramIcon from "@/components/icons/InstagramIcon";

export default function LocationSection() {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const fullAddress =
    "Shop No-24 & 25, Santushti Shopping Complex, Opp. Samrat Hotel, Chanakyapuri, New Delhi 110021";

  const copyAddressToClipboard = () => {
    navigator.clipboard.writeText(fullAddress);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  return (
    <section id="location" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-travertine-100/70">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-14 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full glass-travertine border border-rose-300 text-xs font-semibold text-espresso-900 uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5 text-rose-400" />
            Diplomatic Enclave • Chanakyapuri
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-espresso-900">
            Find Our Parisian Sanctuary
          </h2>
          <p className="text-base sm:text-lg text-espresso-700 font-light leading-relaxed">
            Situated within the tranquil greenery of the Santushti Shopping Complex, opposite Hotel Samrat.
          </p>
        </motion.div>

        {/* Location & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Address, Timings & Amenities */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            {/* Address & Hours Card */}
            <div className="p-8 rounded-3xl glass-travertine border border-rose-300/60 shadow-rose-soft space-y-6">
              {/* Address */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-rose-500 text-xs font-bold uppercase tracking-wider">
                  <MapPin className="w-4 h-4" />
                  Address & Location
                </div>
                <h3 className="font-editorial text-2xl font-bold text-espresso-900">
                  Shop No-24 & 25, Santushti Shopping Complex
                </h3>
                <p className="text-sm text-espresso-700 font-light">
                  Opp. Samrat Hotel, Race Course Road, Chanakyapuri, New Delhi, Delhi 110021
                </p>

                {/* Quick Copy Button */}
                <button
                  onClick={copyAddressToClipboard}
                  className="mt-2 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-rose-100/70 hover:bg-rose-200/80 text-xs font-semibold text-espresso-900 transition-colors"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Address Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-espresso-700" />
                      <span>Copy Exact Cab Destination</span>
                    </>
                  )}
                </button>
              </div>

              <hr className="border-rose-200/60" />

              {/* Operating Timings */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-rose-500 text-xs font-bold uppercase tracking-wider">
                  <Clock className="w-4 h-4" />
                  Visiting Hours
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-espresso-900">Monday – Sunday</span>
                  <span className="px-3 py-1 rounded-full bg-sage-100 text-sage-800 font-medium text-xs">
                    11:00 AM – 9:30 PM
                  </span>
                </div>
                <p className="text-xs text-espresso-600 font-light">
                  • Afternoon High Tea served daily from 1:30 PM to 5:30 PM.
                  <br />• Last dining order taken at 9:00 PM.
                </p>
              </div>

              <hr className="border-rose-200/60" />

              {/* Concierge Hotline */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-rose-500 text-xs font-bold uppercase tracking-wider">
                  <Phone className="w-4 h-4" />
                  Concierge Direct
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="tel:+918882927513"
                    className="flex-1 min-w-[140px] px-4 py-3 rounded-2xl bg-espresso-900 text-travertine-50 text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2 hover:bg-espresso-800 transition-colors shadow-sm"
                  >
                    <Phone className="w-3.5 h-3.5 text-rose-300" />
                    <span>+91 88829 27513</span>
                  </a>

                  <a
                    href="https://wa.me/918882927513?text=Bonjour%20Café%20De%20Flora,%20I%20am%20on%20my%20way%20and%20need%20directions."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[120px] px-4 py-3 rounded-2xl bg-emerald-600 text-white text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href="https://www.instagram.com/cafedefloraindia/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3 rounded-2xl bg-rose-100/80 hover:bg-rose-200 text-espresso-900 text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm border border-rose-200/80"
                    title="Follow @cafedefloraindia on Instagram"
                  >
                    <InstagramIcon className="w-4 h-4 text-rose-600" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Travel Guide Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl glass-travertine border border-rose-200 text-left space-y-1 shadow-xs">
                <div className="flex items-center gap-2 text-sage-700 text-xs font-bold">
                  <Car className="w-4 h-4" />
                  Valet & Parking
                </div>
                <p className="text-xs text-espresso-700">
                  Complimentary valet & parking inside Santushti Complex gate.
                </p>
              </div>

              <div className="p-4 rounded-2xl glass-travertine border border-rose-200 text-left space-y-1 shadow-xs">
                <div className="flex items-center gap-2 text-sage-700 text-xs font-bold">
                  <Train className="w-4 h-4" />
                  Nearest Metro
                </div>
                <p className="text-xs text-espresso-700">
                  Lok Kalyan Marg (Yellow Line) & Jor Bagh (5 mins cab ride).
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Styled Map with Pulsing Floral Pin */}
          <div className="lg:col-span-7 relative min-h-[420px] rounded-3xl overflow-hidden glass-travertine border border-rose-300/60 shadow-rose-elevated flex flex-col justify-between p-6 sm:p-8">
            {/* Decorative Map Base Graphic */}
            <div className="absolute inset-0 bg-[#f4ebe3] opacity-90">
              {/* Stylized street vectors */}
              <svg
                className="w-full h-full object-cover"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 800 600"
              >
                <rect width="100%" height="100%" fill="#FAF6F0" />
                {/* Greenery parks */}
                <path
                  d="M0,0 L320,0 L280,240 L0,180 Z"
                  fill="#DFEAE2"
                  opacity="0.7"
                />
                <path
                  d="M480,350 L800,280 L800,600 L420,600 Z"
                  fill="#DFEAE2"
                  opacity="0.7"
                />
                {/* Major Avenues (Chanakyapuri style) */}
                <path
                  d="M-50,300 Q 300,280 850,320"
                  stroke="#E8DACB"
                  strokeWidth="28"
                  fill="none"
                />
                <path
                  d="M260,-50 L380,650"
                  stroke="#E8DACB"
                  strokeWidth="24"
                  fill="none"
                />
                <path
                  d="M520,-50 L420,650"
                  stroke="#E8DACB"
                  strokeWidth="18"
                  fill="none"
                />
                <path
                  d="M100,500 L700,100"
                  stroke="#E8DACB"
                  strokeWidth="14"
                  fill="none"
                />
                {/* Roundabout */}
                <circle cx="340" cy="290" r="45" fill="#FAF6F0" stroke="#E8DACB" strokeWidth="16" />
                <circle cx="340" cy="290" r="30" fill="#DFEAE2" />
                {/* Complex Area */}
                <rect x="360" y="240" width="160" height="110" rx="16" fill="#F7ECE8" stroke="#E49B9B" strokeWidth="2" strokeDasharray="4 4" />
                <text x="375" y="265" fill="#5B7563" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
                  SANTUSHTI COMPLEX
                </text>
                <text x="375" y="280" fill="#7A685D" fontSize="9" fontFamily="sans-serif">
                  Opp. Hotel Samrat
                </text>
              </svg>
            </div>

            {/* Pulsing Floral Pin Marker Animation */}
            <div className="absolute top-[48%] left-[58%] sm:left-[55%] -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center pointer-events-none">
              {/* Concentric Pulsing Radar Rings */}
              <div className="relative flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-rose-400/30 animate-radar absolute" />
                <div className="w-10 h-10 rounded-full bg-rose-500/40 animate-ping absolute" />
                <div className="w-12 h-12 rounded-full bg-espresso-900 text-rose-300 border-2 border-rose-300 shadow-xl flex items-center justify-center relative z-10 scale-110">
                  <Sparkles className="w-6 h-6 text-rose-300" />
                </div>
              </div>

              {/* Pin Callout Badge */}
              <div className="mt-3 px-3.5 py-1.5 rounded-full bg-espresso-900 text-travertine-50 text-xs font-bold shadow-xl border border-rose-300 flex items-center gap-1.5 whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Café De Flora • Shop 24-25</span>
              </div>
            </div>

            {/* Top Map Action Header */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="px-4 py-1.5 rounded-full glass-travertine text-espresso-900 text-xs font-semibold border border-rose-300/60 shadow-sm flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-rose-500" />
                Santushti Shopping Complex, Chanakyapuri
              </span>
            </div>

            {/* Bottom Floating Map Routing Buttons */}
            <div className="relative z-10 pt-44 flex flex-col sm:flex-row flex-wrap items-center gap-3">
              <a
                href="https://maps.google.com/?q=Cafe+De+Flora+Santushti+Shopping+Complex+Chanakyapuri+New+Delhi"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-espresso-900 text-travertine-50 text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2.5 shadow-rose-soft hover:bg-espresso-800 transition-colors border border-rose-300/40"
              >
                <Navigation className="w-4 h-4 text-rose-300" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-travertine-400" />
              </a>

              <a
                href="https://maps.apple.com/?q=Cafe+De+Flora+Chanakyapuri+New+Delhi"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full glass-travertine text-espresso-900 text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 hover:bg-rose-100/60 transition-colors border border-rose-300/60 shadow-sm"
              >
                <span>Apple Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-espresso-600" />
              </a>

              <a
                href="https://linktr.ee/cafedefloraindia"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full glass-travertine text-espresso-900 text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 hover:bg-rose-100/60 transition-colors border border-rose-300/60 shadow-sm"
                title="View all outlet links and social channels"
              >
                <span>Outlets & Links (Linktree)</span>
                <ExternalLink className="w-3.5 h-3.5 text-rose-500" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
