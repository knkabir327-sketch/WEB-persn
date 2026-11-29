"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Sparkles,
  Star,
  ArrowDown,
  Calendar,
  Coffee,
  Trees,
  Utensils,
  Award,
  ChevronRight,
} from "lucide-react";
import FloralDriftCanvas from "./FloralDriftCanvas";

interface HeroSectionProps {
  onOpenReservation: () => void;
}

export default function HeroSection({ onOpenReservation }: HeroSectionProps) {
  // Stagger animation variants for editorial letters/words
  const titleWords = ["A", "Parisian", "Floral", "Escape", "in", "the", "Heart", "of", "Chanakyapuri"];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 25, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  const badges = [
    { icon: Trees, label: "European Conservatory Dining", highlight: "Glass Roof Atrium" },
    { icon: Coffee, label: "Artisanal Bakes & Floral Brews", highlight: "Fresh Daily at 7 AM" },
    { icon: Utensils, label: "Outdoor Garden Seating", highlight: "Santushti Complex" },
  ];

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-8 pb-20 px-4 sm:px-6 lg:px-8">
      {/* Interactive Floating Petals & Sparkle Canvas */}
      <FloralDriftCanvas />

      {/* Decorative ambient blurred glow orbs */}
      <div className="pointer-events-none absolute -top-20 -left-20 w-96 h-96 rounded-full bg-rose-200/40 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-20 w-96 h-96 rounded-full bg-sage-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 left-1/3 w-[500px] h-[500px] rounded-full bg-rose-100/50 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Editorial Typography & Actions */}
        <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
          {/* High-End Sub-Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-travertine border border-rose-300/60 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
            <span className="text-[11px] font-semibold tracking-[0.2em] text-espresso-900 uppercase">
              Bespoke Parisian Floral Tea Room & Conservatory
            </span>
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
          </motion.div>

          {/* Staggered Editorial Headline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-espresso-900 leading-[1.08]"
          >
            {titleWords.map((word, idx) => (
              <motion.span
                key={idx}
                variants={wordVariants}
                className={`inline-block mr-3 ${
                  word === "Parisian" || word === "Floral" || word === "Chanakyapuri"
                    ? "italic font-normal text-rose-500 underline decoration-rose-300/50 decoration-wavy decoration-1 underline-offset-8"
                    : ""
                }`}
              >
                {word}
              </motion.span>
            ))}
          </motion.div>

          {/* Subtitle & Social Proof */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4 max-w-2xl mx-auto lg:mx-0"
          >
            <p className="text-base sm:text-lg text-espresso-700 font-light leading-relaxed">
              Handcrafted European delicacies, viennoiserie baked fresh at dawn, and aromatic botanical infusions enveloped by cascading fresh roses and vintage chandeliers.
            </p>

            {/* Rating and Social Proof */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1">
              <div className="flex items-center gap-1 bg-amber-50/80 px-3 py-1.5 rounded-lg border border-amber-200/60 shadow-xs">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-bold text-espresso-900 ml-1">4.3 / 5.0</span>
              </div>
              <span className="text-xs text-espresso-500 font-medium">
                Over <strong className="text-espresso-900 font-semibold">2,100+ Verified Diners</strong> at Santushti Complex
              </span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
          >
            <motion.button
              onClick={onOpenReservation}
              whileHover={{ scale: 1.03, boxShadow: "0 20px 30px -10px rgba(228, 155, 155, 0.45)" }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-espresso-900 text-travertine-50 text-xs sm:text-sm font-semibold tracking-widest uppercase flex items-center justify-center gap-3 border border-rose-300/40 shadow-rose-elevated group transition-all"
            >
              <Calendar className="w-4 h-4 text-rose-300 group-hover:scale-110 transition-transform" />
              <span>Reserve High-Tea Table</span>
              <ChevronRight className="w-4 h-4 text-rose-300 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.a
              href="#menu"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto px-8 py-4 rounded-full glass-travertine text-espresso-900 text-xs sm:text-sm font-semibold tracking-widest uppercase flex items-center justify-center gap-2.5 border border-rose-300/60 hover:bg-rose-100/50 shadow-sm transition-all"
            >
              <Utensils className="w-4 h-4 text-sage-600" />
              <span>Explore Digital Menu</span>
              <ArrowDown className="w-4 h-4 text-rose-500 animate-bounce" />
            </motion.a>
          </motion.div>

          {/* Staggered Feature Badges with generous spacing */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-12 pt-4"
          >
            {badges.map((b, idx) => {
              const IconComponent = b.icon;
              return (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl glass-travertine border border-rose-200/60 text-left flex items-start gap-3 shadow-xs hover:border-rose-300 transition-colors"
                >
                  <div className="p-2 rounded-xl bg-rose-100/80 text-espresso-900 shrink-0">
                    <IconComponent className="w-4 h-4 text-rose-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-espresso-900 leading-snug">{b.label}</p>
                    <p className="text-[10px] text-sage-600 font-medium">{b.highlight}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Right Column: High-Fashion Conservatory Showcase Card */}
        <div className="lg:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 1 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.0, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-3xl p-2.5 glass-travertine border border-rose-300/60 shadow-rose-elevated group"
          >
            {/* Image Container with subtle rose-gold border stroke and rounded-3xl corners */}
            <div className="relative h-[440px] sm:h-[500px] w-full rounded-3xl overflow-hidden shadow-inner border border-rose-200/50">
              <Image
                src="/flora-hero.webp"
                alt="Café De Flora Entrance & Conservatory"
                fill
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out rounded-3xl"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/80 via-espresso-950/20 to-transparent pointer-events-none" />

              {/* Floating Live Badge inside image */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold glass-dark text-travertine-50 border border-rose-300/30 shadow-md">
                  <Sparkles className="w-3.5 h-3.5 text-rose-300" />
                  Santushti Shopping Complex
                </span>

                <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold bg-rose-500/90 text-white shadow-md">
                  Chanakyapuri, ND
                </span>
              </div>

              {/* Repositioned Clean Floating Review Badge inside the card frame */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="absolute bottom-6 left-6 z-20 backdrop-blur-md bg-white/90 border border-stone-200/80 rounded-2xl shadow-lg px-4 py-2.5 flex items-center gap-3 max-w-[280px]"
              >
                <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center text-amber-900 font-editorial font-bold text-sm shrink-0 border border-amber-300/60 shadow-xs">
                  ★ 4.3
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-espresso-900 leading-tight">
                    “Most aesthetic tea room in Delhi”
                  </p>
                  <p className="text-[10px] text-sage-700 font-medium">
                    Verified Diner • Google Reviews
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
