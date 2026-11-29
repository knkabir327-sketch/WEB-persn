"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Search,
  MessageCircle,
  Leaf,
  Star,
  Flame,
  Wine,
  X,
  Plus,
  Utensils,
} from "lucide-react";
import { CATEGORIES, MENU_ITEMS } from "@/data/menuData";
import { MenuCategory, MenuItem } from "@/types";

interface InteractiveMenuProps {
  onOpenReservation: () => void;
}

export default function InteractiveMenu({ onOpenReservation }: InteractiveMenuProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [dietaryFilter, setDietaryFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedItemDetail, setSelectedItemDetail] = useState<MenuItem | null>(null);

  // Filtered menu items calculation
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category match
      const matchCategory =
        selectedCategory === "all" || item.category === selectedCategory;

      // Dietary filter match
      let matchDiet = true;
      if (dietaryFilter === "veg") {
        matchDiet = item.tags.includes("Vegetarian");
      } else if (dietaryFilter === "eggless") {
        matchDiet = item.tags.includes("Eggless");
      } else if (dietaryFilter === "chef") {
        matchDiet = item.tags.includes("Chef Special");
      } else if (dietaryFilter === "floral") {
        matchDiet = item.tags.includes("Floral Infusion");
      }

      // Search match
      let matchSearch = true;
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        matchSearch =
          item.title.toLowerCase().includes(query) ||
          (item.frenchTitle && item.frenchTitle.toLowerCase().includes(query)) ||
          item.description.toLowerCase().includes(query);
      }

      return matchCategory && matchDiet && matchSearch;
    });
  }, [selectedCategory, dietaryFilter, searchQuery]);

  return (
    <section id="menu" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-travertine-50">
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
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            Gastronomie & Viennoiserie
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-espresso-900">
            The Botanical Culinary Menu
          </h2>
          <p className="text-base sm:text-lg text-espresso-700 font-light leading-relaxed">
            Every dish is thoughtfully composed with artisanal French techniques, organic floral infusions, and the finest seasonal ingredients.
          </p>
        </motion.div>

        {/* Search & Dietary Filters Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-espresso-500" />
            <input
              type="text"
              placeholder="Search dishes, pastries, teas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-9 py-2.5 rounded-full glass-travertine border border-rose-200/80 text-sm text-espresso-900 placeholder:text-espresso-400 focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-200 transition-all shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-espresso-400 hover:text-espresso-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Dietary Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-center">
            {[
              { id: "all", label: "All Items" },
              { id: "veg", label: "Vegetarian 🌱" },
              { id: "eggless", label: "Eggless 🥚" },
              { id: "chef", label: "Chef's Special ⭐" },
              { id: "floral", label: "Floral Infusions 🌸" },
            ].map((diet) => {
              const isSelected = dietaryFilter === diet.id;
              return (
                <button
                  key={diet.id}
                  onClick={() => setDietaryFilter(diet.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 ${
                    isSelected
                      ? "bg-sage-700 text-white shadow-xs"
                      : "glass-travertine text-espresso-700 hover:text-espresso-900 border border-rose-200/50"
                  }`}
                >
                  {diet.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Tabs with Animated Highlight Slider */}
        <div className="relative mb-12 overflow-x-auto pb-3 scrollbar-none">
          <div className="flex items-center justify-start lg:justify-center gap-2 min-w-max p-1.5 rounded-full glass-travertine border border-rose-200/60 shadow-xs">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-colors duration-300 z-10 ${
                    isActive ? "text-travertine-50" : "text-espresso-700 hover:text-espresso-950"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryHighlight"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-espresso-900 to-espresso-800 shadow-md -z-10"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Items Grid with AnimatePresence & Staggered Motion */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
                transition={{
                  duration: 0.5,
                  delay: (index % 6) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group relative rounded-3xl glass-travertine border border-rose-300/60 ring-1 ring-rose-200/30 overflow-hidden shadow-rose-soft hover:shadow-rose-elevated transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Dish Image Container */}
                  <div className="relative h-60 w-full overflow-hidden bg-rose-100/50 rounded-t-3xl">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out rounded-t-3xl"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/70 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                    {/* Price Tag Pill */}
                    <div className="absolute top-3.5 right-3.5 px-3.5 py-1.5 rounded-full glass-dark border border-rose-300/30 text-rose-200 font-editorial font-bold text-base shadow-md">
                      ₹{item.price}
                    </div>

                    {/* Dietary Tags Overlay */}
                    <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                      {item.tags.slice(0, 2).map((tag, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold glass-dark text-travertine-100 border border-white/20 shadow-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 space-y-3">
                    <div>
                      {item.frenchTitle && (
                        <p className="text-[11px] font-medium text-rose-500 italic tracking-wide">
                          {item.frenchTitle}
                        </p>
                      )}
                      <h3 className="font-editorial text-2xl font-bold text-espresso-900 group-hover:text-rose-600 transition-colors leading-snug">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-espresso-700 font-light leading-relaxed">
                      {item.description}
                    </p>

                    {/* Tasting Notes */}
                    {item.tastingNotes && (
                      <div className="p-2.5 rounded-xl bg-rose-50/70 border border-rose-200/40 text-[11px] text-sage-700 flex items-start gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                        <span>
                          <strong className="font-semibold text-espresso-900">Notes:</strong>{" "}
                          {item.tastingNotes}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="px-6 pb-6 pt-2 border-t border-rose-100/60 flex items-center justify-between gap-3">
                  {item.pairingRecommendation ? (
                    <div className="flex items-center gap-1.5 text-[10px] text-espresso-500 truncate">
                      <Wine className="w-3 h-3 text-rose-400 shrink-0" />
                      <span className="truncate">Pair: {item.pairingRecommendation}</span>
                    </div>
                  ) : (
                    <span className="text-[10px] text-sage-600 font-medium">Santushti Special</span>
                  )}

                  {/* WhatsApp Dish Inquiry */}
                  <motion.a
                    href={`https://wa.me/918882927513?text=Bonjour%20Café%20De%20Flora,%20I%20would%20like%20to%20order/inquire%20about%20the%20${encodeURIComponent(
                      item.title
                    )}%20(₹${item.price}).`}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200/80 text-xs font-semibold transition-all shrink-0 shadow-xs"
                    title="Inquire or pre-order on WhatsApp"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Inquire</span>
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty Search State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16 space-y-4">
            <div className="w-16 h-16 rounded-full bg-rose-100 mx-auto flex items-center justify-center text-rose-400">
              <Utensils className="w-8 h-8" />
            </div>
            <h3 className="font-editorial text-2xl font-bold text-espresso-900">
              No matching delicacies found
            </h3>
            <p className="text-sm text-espresso-600">
              Try adjusting your search keywords or dietary filters.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setDietaryFilter("all");
                setSearchQuery("");
              }}
              className="px-5 py-2 rounded-full bg-espresso-900 text-travertine-50 text-xs uppercase tracking-widest font-semibold"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Bottom Menu Footnote */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-4 sm:p-6 rounded-2xl glass-travertine border border-rose-300/40 shadow-rose-soft">
            <p className="text-xs sm:text-sm text-espresso-800">
              Have specific dietary requests or planning a private high-tea gathering?
            </p>
            <button
              onClick={onOpenReservation}
              className="px-6 py-2.5 rounded-full bg-espresso-900 text-travertine-50 text-xs uppercase tracking-widest font-semibold hover:bg-espresso-800 transition-colors shadow-xs"
            >
              Reserve a Private Table
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
