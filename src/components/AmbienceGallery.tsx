"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Heart,
  Share2,
} from "lucide-react";
import InstagramIcon from "@/components/icons/InstagramIcon";
import { GALLERY_ITEMS } from "@/data/galleryData";
import { GalleryItem } from "@/types";

export default function AmbienceGallery() {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedPhotoIndex(index);
  };

  const closeLightbox = () => {
    setSelectedPhotoIndex(null);
  };

  const nextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((selectedPhotoIndex + 1) % GALLERY_ITEMS.length);
    }
  };

  const prevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((selectedPhotoIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    }
  };

  return (
    <section id="ambience" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-rose-50/30 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Title Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-14 space-y-4"
        >
          <a
            href="https://www.instagram.com/cafedefloraindia/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full glass-travertine border border-rose-300 text-xs font-semibold text-espresso-900 uppercase tracking-widest hover:bg-rose-100/70 transition-colors shadow-xs"
          >
            <InstagramIcon className="w-3.5 h-3.5 text-rose-500" />
            @cafedefloraindia
          </a>
          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-espresso-900">
            The Floral Conservatory Moments
          </h2>
          <p className="text-base sm:text-lg text-espresso-700 font-light leading-relaxed">
            Every corner is an aesthetic canvas. Discover the romance of our floral installations, sunlit courtyard, and artisanal tablescapes.
          </p>
        </motion.div>

        {/* Dynamic Masonry / Mosaic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[280px]">
          {GALLERY_ITEMS.map((item, index) => {
            // Give specific items spanning classes for a mosaic feel
            const isSpanCol2 = index === 0 || index === 3;
            const isSpanRow2 = index === 0 || index === 6;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.92, y: 25 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => openLightbox(index)}
                className={`group relative rounded-3xl overflow-hidden cursor-pointer border border-rose-300/50 ring-1 ring-rose-200/30 shadow-rose-soft hover:shadow-rose-elevated transition-all ${
                  isSpanCol2 ? "sm:col-span-2" : ""
                } ${isSpanRow2 ? "sm:row-span-2" : ""}`}
              >
                {/* Image */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out rounded-3xl"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />

                {/* Constant subtle gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/60 via-transparent to-transparent opacity-40 group-hover:opacity-0 transition-opacity duration-300" />

                {/* Sleek Rose-Colored Glass Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-rose-950/90 via-rose-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400 p-6 flex flex-col justify-between backdrop-blur-[2px]">
                  {/* Top Bar with Instagram Tag */}
                  <div className="flex items-center justify-between text-travertine-50">
                    <a
                      href="https://www.instagram.com/cafedefloraindia/"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium glass-dark border border-white/20 hover:border-rose-300 hover:text-rose-200 transition-colors"
                    >
                      <InstagramIcon className="w-3.5 h-3.5 text-rose-300" />
                      {item.instagramTag.split(" ")[0]}
                    </a>
                    <div className="w-8 h-8 rounded-full glass-dark flex items-center justify-center text-rose-300">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Bottom Captions */}
                  <div className="space-y-1.5 text-travertine-50 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h4 className="font-editorial text-2xl font-bold text-rose-200">
                      {item.title}
                    </h4>
                    <p className="text-xs text-travertine-200 line-clamp-2 font-light">
                      {item.caption}
                    </p>
                    <span className="text-[10px] text-rose-300 tracking-wider uppercase font-semibold block pt-1">
                      Click to expand view
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Instagram Follow Callout */}
        <div className="mt-14 text-center">
          <motion.a
            href="https://www.instagram.com/cafedefloraindia/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full glass-travertine border border-rose-300/60 text-espresso-900 text-xs uppercase tracking-widest font-semibold shadow-rose-soft hover:bg-rose-100/60 transition-all"
          >
            <InstagramIcon className="w-4 h-4 text-rose-500" />
            <span>Follow @cafedefloraindia on Instagram</span>
          </motion.a>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedPhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-espresso-950/90 backdrop-blur-md"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-50 p-3 rounded-full glass-dark text-travertine-100 hover:text-white border border-white/20 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Previous Button */}
            <button
              onClick={prevPhoto}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full glass-dark text-travertine-100 hover:text-white border border-white/20 transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next Button */}
            <button
              onClick={nextPhoto}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full glass-dark text-travertine-100 hover:text-white border border-white/20 transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Main Lightbox Content Card */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[85vh] rounded-3xl overflow-hidden glass-dark border border-rose-300/30 flex flex-col md:flex-row shadow-2xl"
            >
              {/* Media preview */}
              <div className="relative h-72 md:h-[520px] md:w-3/5 bg-black">
                <Image
                  src={GALLERY_ITEMS[selectedPhotoIndex].image}
                  alt={GALLERY_ITEMS[selectedPhotoIndex].title}
                  fill
                  className="object-contain md:object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </div>

              {/* Story Narrative & Instagram Details */}
              <div className="p-6 md:p-8 md:w-2/5 flex flex-col justify-between text-travertine-50 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-rose-300 tracking-widest uppercase">
                    <Sparkles className="w-3.5 h-3.5 text-rose-400" />
                    Santushti Conservatory
                  </div>

                  <h3 className="font-editorial text-3xl font-bold text-rose-100">
                    {GALLERY_ITEMS[selectedPhotoIndex].title}
                  </h3>

                  <p className="text-sm text-travertine-300 font-light leading-relaxed">
                    {GALLERY_ITEMS[selectedPhotoIndex].caption}
                  </p>

                  <a
                    href="https://www.instagram.com/cafedefloraindia/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-rose-200 flex items-center justify-between hover:bg-white/10 hover:border-rose-300/50 transition-colors"
                  >
                    <span className="flex items-center gap-1.5">
                      <InstagramIcon className="w-3.5 h-3.5 text-rose-300" />
                      {GALLERY_ITEMS[selectedPhotoIndex].instagramTag}
                    </span>
                    <span className="text-[10px] text-rose-300 font-semibold underline uppercase">
                      View Profile
                    </span>
                  </a>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-travertine-400">
                    Photo {selectedPhotoIndex + 1} of {GALLERY_ITEMS.length}
                  </span>
                  <a
                    href="https://wa.me/918882927513?text=Bonjour%20Café%20De%20Flora,%20I%20loved%20this%20ambience%20photo%20and%20want%20to%20book%20a%20table!"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs font-semibold tracking-wider uppercase transition-colors"
                  >
                    Reserve Table Here
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
