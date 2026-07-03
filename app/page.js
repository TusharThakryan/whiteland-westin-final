"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import About from "@/components/About";
import Highlights from "@/components/Highlights";
import Amenities from "@/components/Amenities";
import FloorPlans from "@/components/FloorPlans";
import EmiCalculator from "@/components/EmiCalculator";
import Location from "@/components/Location";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import StickyActionBar from "@/components/StickyActionBar";
import FloatingContactButtons from "@/components/FloatingContactButtons";
import AIConcierge from "@/components/AIConcierge";
import Modal from "@/components/Modal";
import EnquiryFlow from "@/components/EnquiryFlow";
import SiteVisitForm from "@/components/SiteVisitForm";

export default function Home() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [visitOpen, setVisitOpen] = useState(false);

  return (
    <>
      <Navbar onEnquire={() => setEnquiryOpen(true)} onBookVisit={() => setVisitOpen(true)} />
      <main>
        <Hero onEnquire={() => setEnquiryOpen(true)} onBookVisit={() => setVisitOpen(true)} />
        <TrustBar />
        <About />
        <Highlights />
        <Amenities />
        <FloorPlans onRequestPlan={() => setEnquiryOpen(true)} />
        <EmiCalculator />
        <Location />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />

      <StickyActionBar onBookVisit={() => setVisitOpen(true)} />
      <FloatingContactButtons />
      <AIConcierge onOpenEnquiry={() => setEnquiryOpen(true)} />

      <Modal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} wide>
        <EnquiryFlow onClose={() => setEnquiryOpen(false)} />
      </Modal>
      <Modal open={visitOpen} onClose={() => setVisitOpen(false)} wide>
        <SiteVisitForm onClose={() => setVisitOpen(false)} />
      </Modal>
    </>
  );
}
