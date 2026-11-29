"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Heart,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUp,
  CheckCircle2,
  Send,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import InstagramIcon from "@/components/icons/InstagramIcon";

interface FooterProps {
  onOpenReservation: () => void;
}

export default function Footer({ onOpenReservation }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-espresso-950 text-travertine-100 relative overflow-hidden pt-20 pb-12 border-t border-rose-900/40">
      {/* Decorative ambient gradients */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-rose-900/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top VIP Flora Club Banner */}
        <div className="mb-16 p-8 sm:p-12 rounded-3xl glass-dark border border-rose-400/20 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center lg:text-left max-w-xl">
            <div className="inline-flex items-center gap-2 text-rose-300 text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              L'Adhésion Privée
            </div>
            <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-travertine-50">
              Join the Flora Society
            </h3>
            <p className="text-sm text-travertine-300 font-light">
              Receive secret high-tea seasonal invitations, bespoke dessert releases, and priority reservations at Santushti Complex.
            </p>
          </div>

          <div className="w-full lg:w-auto">
            {subscribed ? (
              <div className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-sage-800 text-sage-100 border border-sage-600 text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Bienvenue! You are now subscribed to the Flora Society.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row items-center gap-3 w-full"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full sm:w-80 px-5 py-3.5 rounded-full bg-white/10 border border-rose-300/30 text-sm text-travertine-50 placeholder:text-travertine-400 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400 transition-all"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 shadow-rose-soft transition-colors"
                >
                  <span>Subscribe</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Main Footer Links & Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-rose-900/30">
          {/* Column 1: Monogram & Brand Story */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-rose-400/60 bg-rose-950 flex items-center justify-center text-rose-200">
                <span className="font-editorial text-xl italic font-bold">F</span>
              </div>
              <div>
                <span className="font-editorial text-2xl font-bold tracking-[0.2em] text-travertine-50 uppercase">
                  Café De Flora
                </span>
                <p className="text-[9px] tracking-[0.25em] text-rose-300 font-semibold uppercase">
                  Chanakyapuri • New Delhi
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-travertine-300 font-light leading-relaxed">
              A bespoke Parisian botanical conservatory cafe nestled in Santushti Shopping Complex. Celebrating European baking traditions, botanical infusions, and timeless floral elegance.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://www.instagram.com/cafedefloraindia/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-rose-300 hover:bg-rose-500 hover:text-white transition-colors"
                aria-label="Instagram (@cafedefloraindia)"
                title="Follow @cafedefloraindia on Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://linktr.ee/cafedefloraindia"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-rose-300 hover:bg-rose-500 hover:text-white transition-colors"
                aria-label="All Outlets & Links (Linktree)"
                title="All Outlets & Links (Linktree)"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/918882927513"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-emerald-400 hover:bg-emerald-600 hover:text-white transition-colors"
                aria-label="WhatsApp Concierge"
                title="WhatsApp Concierge"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="tel:+918882927513"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-rose-300 hover:bg-rose-500 hover:text-white transition-colors"
                aria-label="Phone Hotline"
                title="Call Direct"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-rose-300">
              Navigation
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-travertine-300">
              <li>
                <a href="#ambience" className="hover:text-rose-200 transition-colors">
                  Floral Ambience
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-rose-200 transition-colors">
                  Signature Menu
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-rose-200 transition-colors">
                  High Tea & Bakes
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenReservation}
                  className="hover:text-rose-200 transition-colors text-left"
                >
                  Table Reservation
                </button>
              </li>
              <li>
                <a href="#location" className="hover:text-rose-200 transition-colors">
                  Location & Map
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/cafedefloraindia/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-rose-200 transition-colors flex items-center gap-1.5"
                >
                  <span>Instagram</span>
                  <ExternalLink className="w-3 h-3 text-rose-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://linktr.ee/cafedefloraindia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-rose-200 transition-colors flex items-center gap-1.5"
                >
                  <span>Outlets Linktree</span>
                  <ExternalLink className="w-3 h-3 text-rose-400" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Hours & Experiences */}
          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-rose-300">
              Timings & Rituals
            </p>
            <div className="space-y-2 text-xs text-travertine-300">
              <div>
                <strong className="text-travertine-100 block">Monday – Sunday</strong>
                <span>11:00 AM – 9:30 PM</span>
              </div>
              <div>
                <strong className="text-travertine-100 block">Royal High Tea Service</strong>
                <span>Daily 1:30 PM – 5:30 PM</span>
              </div>
              <div>
                <strong className="text-travertine-100 block">Evening Candlelight Dining</strong>
                <span>6:00 PM – 9:30 PM</span>
              </div>
            </div>
          </div>

          {/* Column 4: Contact & Concierge */}
          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-rose-300">
              Concierge & Address
            </p>
            <div className="space-y-2 text-xs text-travertine-300">
              <p className="leading-relaxed">
                Shop No-24 & 25, Santushti Shopping Complex, Opp. Samrat Hotel, Chanakyapuri, New Delhi 110021
              </p>
              <p>
                Direct Phone:{" "}
                <a href="tel:+918882927513" className="text-rose-300 hover:underline">
                  +91 88829 27513
                </a>
              </p>
              <p>
                WhatsApp:{" "}
                <a
                  href="https://wa.me/918882927513"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:underline"
                >
                  +91 88829 27513
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-travertine-400 font-light">
          <div className="flex items-center gap-1.5 text-center sm:text-left">
            <span>© {new Date().getFullYear()} Café De Flora. Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 inline" />
            <span>for Parisian tea & botanical lovers.</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-rose-300 hover:text-rose-200 transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
