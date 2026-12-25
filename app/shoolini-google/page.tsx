"use client";

import { useState, useEffect } from "react";
import Header from "@/app/components/header";
import HeroSection from "@/app/components/HeroSection";
import Accreditation from "@/app/components/Accreditation";
import CourseCards from "@/app/components/CourseCards";
import ShooliniCard from "@/app/components/About";
import WhyChooseSection from "@/app/components/Whychoose";
import Placement from "@/app/components/placement";
import FAQ from "@/app/components/FAQ";
import Footer from "@/app/components/Footer";
import EnquiryModal from "@/app/components/EnquiryModal";
import StickyFooter from "@/app/components/StickyFooter";

// ✅ Google Ads landing page — source for all leads from this page
const GOOGLE_CAMPAIGN = "shoolini_google";

export default function ShooliniGooglePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsModalOpen(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const openModal = (course = "") => {
    setSelectedCourse(course);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <main>
      <Header onOpenModal={() => openModal()} />
      <HeroSection onOpenModal={() => openModal()} campaign={GOOGLE_CAMPAIGN} />
      <div id="approvals">
        <Accreditation />
      </div>
      <div id="course">
        <CourseCards onOpenModal={(course) => openModal(course)} />
      </div>
      <div id="about">
        <ShooliniCard onOpenModal={() => openModal()} />
      </div>
      <div id="why-us">
        <WhyChooseSection />
      </div>
      <Placement />
      <FAQ />
      <Footer />

      <EnquiryModal
        isOpen={isModalOpen}
        onClose={closeModal}
        courseName={selectedCourse}
        campaign={GOOGLE_CAMPAIGN}
      />

      <StickyFooter onOpenModal={() => openModal()} />
    </main>
  );
}
