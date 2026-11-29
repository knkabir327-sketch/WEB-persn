"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Calendar,
  MessageCircle,
  Menu as MenuIcon,
  X,
  Clock,
  MapPin,
  ChevronRight,
  Phone,
} from "lucide-react";
import InstagramIcon from "@/components/icons/InstagramIcon";

interface HeaderProps {
  onOpenReservation: () => void;
}

export default function Header({ onOpenReservation }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Floral Ambience", href: "#ambience" },
    { name: "Signature Menu", href: "#menu" },
    { name: "High Tea & Bakes", href: "#experience" },
    { name: "Reserve Table", href: "#reserve", onClick: onOpenReservation },
    { name: "Location & Timings", href: "#location" },
  ];

  return (
    <>
      {/* Top Banner Notice (Subtle luxury bar) */}
      <div className="bg-espresso-900 text-travertine-100 text-xs py-2 px-4 border-b border-rose-900/30">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-sage-700/60 text-sage-100 border border-sage-500/40">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Open Today: 11:00 AM – 9:30 PM
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-travertine-300">
              <MapPin className="w-3.5 h-3.5 text-rose-300" />
              Santushti Shopping Complex, Chanakyapuri
            </span>
          </div>

          <div className="flex items-center gap-4 text-travertine-200">
            <a
              href="https://www.instagram.com/cafedefloraindia/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-rose-300 hover:text-rose-200 transition-colors"
              aria-label="Instagram (@cafedefloraindia)"
            >
              <InstagramIcon className="w-3.5 h-3.5 text-rose-300" />
              <span className="hidden sm:inline">@cafedefloraindia</span>
            </a>
            <span className="text-espresso-700 hidden sm:inline">•</span>
            <a
              href="tel:+918882927513"
              className="flex items-center gap-1.5 hover:text-rose-300 transition-colors"
            >
              <Phone className="w-3 h-3 text-rose-300" />
              <span>+91 88829 27513</span>
            </a>
            <span className="text-espresso-700">•</span>
            <a
              href="https://wa.me/918882927513?text=Bonjour%20Café%20De%20Flora,%20I%20would%20like%20to%20inquire%20about%20a%20table%20reservation."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-emerald-300 hover:text-emerald-200 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Concierge</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "glass-travertine shadow-rose-soft py-3.5 border-b border-rose-200/40"
            : "bg-travertine-50/70 backdrop-blur-sm py-5 border-b border-rose-200/20"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Monogram & Title */}
          <a href="#" className="group flex items-center gap-3.5 text-left">
            <div className="w-10 h-10 rounded-full border border-rose-300/80 bg-rose-100/80 flex items-center justify-center text-espresso-900 group-hover:scale-105 group-hover:border-rose-400 transition-all duration-300 shadow-sm">
              <span className="font-editorial text-xl italic font-bold tracking-tight text-espresso-900">
                F
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-editorial text-xl sm:text-2xl font-bold tracking-[0.2em] text-espresso-900 uppercase">
                  Café De Flora
                </span>
                <Sparkles className="w-3.5 h-3.5 text-rose-400 opacity-80" />
              </div>
              <p className="text-[9px] sm:text-[10px] tracking-[0.25em] text-sage-600 font-medium uppercase">
                Chanakyapuri • New Delhi
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links with animated underline */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  if (link.onClick) {
                    e.preventDefault();
                    link.onClick();
                  }
                }}
                onMouseEnter={() => setHoveredLink(link.name)}
                onMouseLeave={() => setHoveredLink(null)}
                className="relative py-1 text-sm font-medium tracking-wide text-espresso-700 hover:text-espresso-950 transition-colors"
              >
                <span>{link.name}</span>
                {hoveredLink === link.name && (
                  <motion.div
                    layoutId="header-underline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-rose-300 via-rose-400 to-sage-500 rounded-full"
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    exit={{ opacity: 0, scaleX: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <motion.a
              href="https://www.instagram.com/cafedefloraindia/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2.5 rounded-full bg-rose-100/80 text-rose-800 border border-rose-200/60 hover:bg-rose-200 transition-colors shadow-sm"
              title="Follow @cafedefloraindia on Instagram"
              aria-label="Instagram (@cafedefloraindia)"
            >
              <InstagramIcon className="w-4 h-4 text-rose-700" />
            </motion.a>

            <motion.a
              href="https://wa.me/918882927513?text=Bonjour%20Café%20De%20Flora,%20I%20would%20like%20to%20reserve%20a%20table."
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="p-2.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/60 hover:bg-emerald-100 transition-colors shadow-sm"
              title="Chat with WhatsApp Concierge"
            >
              <MessageCircle className="w-4 h-4 text-emerald-700" />
            </motion.a>

            <motion.button
              onClick={onOpenReservation}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="relative overflow-hidden group px-5 py-2.5 rounded-full bg-espresso-900 text-travertine-50 text-xs uppercase tracking-widest font-semibold border border-rose-300/40 shadow-rose-soft hover:bg-espresso-800 transition-all duration-300"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-rose-300" />
                Book a Table
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-rose-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={onOpenReservation}
              className="px-3 py-1.5 rounded-full bg-espresso-900 text-travertine-100 text-xs font-semibold"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full bg-rose-100/80 text-espresso-900 hover:bg-rose-200 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[100px] z-30 lg:hidden glass-travertine border-b border-rose-200/60 shadow-xl overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4">
              <div className="space-y-2">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={(e) => {
                      setMobileMenuOpen(false);
                      if (link.onClick) {
                        e.preventDefault();
                        link.onClick();
                      }
                    }}
                    className="flex items-center justify-between py-2.5 text-base font-medium text-espresso-900 border-b border-rose-100 hover:text-rose-600 transition-colors"
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-rose-400" />
                  </motion.a>
                ))}
              </div>

              <div className="pt-4 space-y-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenReservation();
                  }}
                  className="w-full py-3 rounded-xl bg-espresso-900 text-travertine-50 text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 shadow-rose-soft"
                >
                  <Calendar className="w-4 h-4 text-rose-300" />
                  Reserve High Tea / Table
                </button>

                <a
                  href="https://www.instagram.com/cafedefloraindia/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-500 to-rose-600 text-white text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 shadow-sm"
                >
                  <InstagramIcon className="w-4 h-4 text-white" />
                  Follow @cafedefloraindia on Instagram
                </a>

                <a
                  href="https://wa.me/918882927513?text=Bonjour%20Café%20De%20Flora,%20I%20would%20like%20to%20inquire%20about%20a%20table%20reservation."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-emerald-700 text-emerald-50 text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Concierge (+91 88829 27513)
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
