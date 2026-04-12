"use client";

import { useState } from "react";
import PageLoader from "@/components/PageLoader";
import SakuraCanvas from "@/components/SakuraCanvas";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import CertificateModal from "@/components/CertificateModal";
import LearningSection from "@/components/LearningSection";
import ContactSection from "@/components/ContactSection";
import ContactModal from "@/components/ContactModal";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  const [certOpen, setCertOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      {/* Fixed Parallax Background for depth so it's not plain */}
      <div 
        className="fixed inset-0 pointer-events-none z-[0]"
        style={{
          backgroundImage: "url('/images/hero-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.25,
          filter: "blur(2px) saturate(0.8)"
        }}
      ></div>

      <PageLoader />
      <SakuraCanvas />
      <Navbar onContactClick={() => setContactOpen(true)} />

      <ScrollReveal>
        <main className="relative">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection onOpenCertificates={() => setCertOpen(true)} />
          <LearningSection />
          <ContactSection onOpenContact={() => setContactOpen(true)} />
        </main>
      </ScrollReveal>

      <Footer />

      <CertificateModal open={certOpen} onClose={() => setCertOpen(false)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
