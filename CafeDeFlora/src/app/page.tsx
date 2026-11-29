"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ExperienceSpotlight from "@/components/ExperienceSpotlight";
import InteractiveMenu from "@/components/InteractiveMenu";
import AmbienceGallery from "@/components/AmbienceGallery";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";
import ReservationModal from "@/components/ReservationModal";
import FloatingConcierge from "@/components/FloatingConcierge";

export default function HomePage() {
  const [reservationModalOpen, setReservationModalOpen] = useState(false);

  const openReservationModal = () => {
    setReservationModalOpen(true);
  };

  const closeReservationModal = () => {
    setReservationModalOpen(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen flex flex-col relative selection:bg-rose-200 selection:text-espresso-900 overflow-x-hidden"
    >
      {/* Top Header & Sticky Nav */}
      <Header onOpenReservation={openReservationModal} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Immersive Hero Section with Floating Petals Canvas */}
        <HeroSection onOpenReservation={openReservationModal} />

        {/* 2. Signature High Tea & Conservatory Experience Spotlight */}
        <ExperienceSpotlight onOpenReservation={openReservationModal} />

        {/* 3. Categorized Interactive Menu with WhatsApp Inquiry */}
        <InteractiveMenu onOpenReservation={openReservationModal} />

        {/* 4. Floral Ambience & Instagram Mosaic Gallery */}
        <AmbienceGallery />

        {/* 5. Location, Radar Pulse Map & Timings */}
        <LocationSection />
      </main>

      {/* Footer */}
      <Footer onOpenReservation={openReservationModal} />

      {/* Interactive Reservation / High Tea Modal */}
      <ReservationModal
        isOpen={reservationModalOpen}
        onClose={closeReservationModal}
      />

      {/* Sticky Floating WhatsApp & Back to Top Widget */}
      <FloatingConcierge onOpenReservation={openReservationModal} />
    </motion.div>
  );
}
