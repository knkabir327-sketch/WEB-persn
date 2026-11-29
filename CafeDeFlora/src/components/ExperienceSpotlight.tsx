"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Crown,
  Trees,
  Coffee,
  CheckCircle2,
  Calendar,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

interface ExperienceSpotlightProps {
  onOpenReservation: () => void;
}

export default function ExperienceSpotlight({ onOpenReservation }: ExperienceSpotlightProps) {
  const [activeTab, setActiveTab] = useState<"hightea" | "conservatory" | "garden" | "coffee">("hightea");

  const experiences = {
    hightea: {
      title: "The Royal Parisian Afternoon High Tea",
      subtitle: "A 3-Tiered Culinary Ritual Served in Fine Heirloom Porcelain",
      image: "/images/high-tea-tier.jpg",
      description:
        "Indulge in our quintessential afternoon high tea service from 1:30 PM to 5:30 PM. Each tier is hand-assembled by our French-trained pastry chefs, featuring warm savory brioche finger sandwiches, seasonal fruit tartlets, rose entremets, and warm scones served with Devonshire clotted cream and house-made raspberry rose jam.",
      highlights: [
        "Curated for couples and groups (₹1,850 for two)",
        "Accompanied by unlimited single-origin teas or floral brews",
        "Includes delicate 24k gold dusted macarons & edible floral garnishes",
        "Advance reservations highly recommended for weekends",
      ],
      badge: "Signature Ritual",
      statNumber: "3 Tiers",
      statLabel: "Of Handcrafted French Delicacies",
    },
    conservatory: {
      title: "The Glass Chandelier Conservatory",
      subtitle: "Dine Under Cascading Flora & Arched Glass Windows",
      image: "/flora-conservatory.webp",
      description:
        "Step into a botanical sanctuary nestled in the serene diplomacy district of Chanakyapuri. Our iconic glass conservatory features soaring ceilings draped in blooming green flora, chandeliers, marble bistro tables, and velvet seating designed for lingering conversations.",
      highlights: [
        "Air-conditioned all-glass conservatory atrium",
        "Photogenic 360° floral ceiling installations",
        "Intimate marble tables with warm brass accents",
        "Ideal for romantic dates, anniversaries & celebrations",
      ],
      badge: "Architectural Vibe",
      statNumber: "360°",
      statLabel: "Floral Canopy Overhead",
    },
    garden: {
      title: "The Santushti Conservatory & Patio",
      subtitle: "Al Fresco Parisian Bistro Dining Beneath Blooming Flora",
      image: "/flora-garden.webp",
      description:
        "Escape the city hustle into our secluded conservatory patio within the prestigious Santushti Shopping Complex. Wrought-iron Parisian bistro chairs, tiled mosaic flooring, and soft acoustic jazz make dining under hanging botanicals completely unforgettable.",
      highlights: [
        "Pet-friendly garden ambiance and conservatory",
        "Golden hour twilight dining with warm Parisian lamps",
        "Lush green botanical courtyard away from city noise",
        "Full dinner & dessert menu served fresh daily",
      ],
      badge: "Outdoor Haven",
      statNumber: "100%",
      statLabel: "Peaceful Garden Atmosphere",
    },
    coffee: {
      title: "Botanical Elixirs & Specialty Brews",
      subtitle: "Two-Tone Lavender Spritzes, Rose Lattes & Artisanal Shakes",
      image: "/flora-beverage.webp",
      description:
        "Every beverage at Café De Flora is an art piece. From our layered butterfly pea lavender spritzes to Damascus rose lattes and Lotus Biscoff thick shakes, our beverage masters pair botanical essences with handcrafted recipes.",
      highlights: [
        "100% Arabica single-origin beans ethically sourced",
        "Organic floral cordials and layered botanical mocktails",
        "Artisanal Lotus Biscoff and Oreo patisserie shakes",
        "Handcrafted botanical brews served with garlic toast",
      ],
      badge: "Barista & Mixology",
      statNumber: "100% Fresh",
      statLabel: "Artisanal Beverages",
    },
  };

  const current = experiences[activeTab];

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-rose-50/40">
      {/* Background aesthetic line decoration */}
      <div className="pointer-events-none absolute inset-0 opacity-15">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="flora-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E49B9B" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#flora-grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-14 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full glass-travertine border border-rose-300 text-xs font-semibold text-espresso-900 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            The Flora Signature Experience
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-espresso-900">
            A Sensory Journey to Paris
          </h2>
          <p className="text-base sm:text-lg text-espresso-700 font-light leading-relaxed">
            Immerse yourself in our distinct dining environments and culinary rituals, where every detail is designed to delight the senses.
          </p>
        </motion.div>

        {/* Experience Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {[
            { id: "hightea", label: "Afternoon High Tea", icon: Crown },
            { id: "conservatory", label: "Rose Conservatory", icon: Sparkles },
            { id: "garden", label: "Santushti Courtyard", icon: Trees },
            { id: "coffee", label: "Specialty Brews", icon: Coffee },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`relative px-5 py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wide flex items-center gap-2.5 transition-all duration-300 ${
                  isActive
                    ? "text-travertine-50 shadow-rose-soft"
                    : "glass-travertine text-espresso-800 hover:text-espresso-950 border border-rose-200/60"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="experienceTabBackground"
                    className="absolute inset-0 rounded-full bg-espresso-900 -z-10"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <Icon className={`w-4 h-4 ${isActive ? "text-rose-300" : "text-sage-600"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center rounded-3xl p-6 sm:p-10 glass-travertine border border-rose-300/50 shadow-rose-elevated"
          >
            {/* Left: Interactive Media Card with rounded-3xl and rose-gold border */}
            <div className="lg:col-span-6 relative">
              <div className="relative h-[360px] sm:h-[440px] w-full rounded-3xl overflow-hidden shadow-md border border-rose-200/60 group">
                <Image
                  src={current.image}
                  alt={current.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 rounded-3xl"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/70 via-transparent to-transparent" />

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold glass-dark text-travertine-100 border border-rose-300/40">
                    {current.badge}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl glass-dark border border-white/10 text-white flex items-center justify-between">
                  <div>
                    <p className="text-xl font-editorial font-bold text-rose-200">{current.statNumber}</p>
                    <p className="text-[11px] text-travertine-300">{current.statLabel}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase tracking-wider text-sage-300 font-semibold">
                      Santushti Complex
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Narrative & Highlights */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-rose-500">
                  {current.badge}
                </p>
                <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-espresso-900 leading-tight">
                  {current.title}
                </h3>
                <p className="text-sm font-medium text-sage-700 italic">
                  {current.subtitle}
                </p>
              </div>

              <p className="text-sm sm:text-base text-espresso-700 leading-relaxed font-light">
                {current.description}
              </p>

              {/* Bullet Checklist */}
              <div className="space-y-3 pt-2">
                {current.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-espresso-800">
                    <CheckCircle2 className="w-4 h-4 text-sage-600 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <motion.button
                  onClick={onOpenReservation}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-6 py-3.5 rounded-full bg-espresso-900 text-travertine-50 text-xs uppercase tracking-widest font-semibold flex items-center gap-2 shadow-rose-soft"
                >
                  <Calendar className="w-3.5 h-3.5 text-rose-300" />
                  <span>Book This Experience</span>
                </motion.button>

                <a
                  href="https://wa.me/918882927513?text=Bonjour%20Café%20De%20Flora,%20I%20am%20interested%20in%20booking%20the%20Royal%20Afternoon%20High%20Tea."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-full glass-travertine border border-rose-300/60 text-espresso-900 text-xs uppercase tracking-widest font-semibold flex items-center gap-2 hover:bg-rose-100/60 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
