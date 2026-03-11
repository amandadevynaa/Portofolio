"use client";

import { useCallback, useEffect } from "react";
import {
  MapPin,
  Clock,
  Buildings,
  Devices,
  FilePy,
  BracketsCurly,
  Database,
  Brain,
  GitBranch,
} from "@phosphor-icons/react";
import ProfileCard from "./ProfileCard";



const LOCATION_ITEMS = [
  { icon: MapPin, label: "Semarang, Indonesia" },
  { icon: Clock, label: "GMT+7 (WIB)" },
  { icon: Buildings, label: "Hybrid" },
  { icon: Devices, label: "AI Apps" },
];

const FLOATING_ICONS = [
  { Icon: FilePy, top: "8%", left: "1%" },
  { Icon: BracketsCurly, top: "20%", right: "2%" },
  { Icon: Database, bottom: "25%", left: "-2%" },
  { Icon: Brain, bottom: "8%", right: "1%" },
  { Icon: GitBranch, top: "45%", left: "-3%" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14 reveal-up">
          <span className="text-neon-pink text-sm font-semibold tracking-widest uppercase block mb-2">
            About Me
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-3">
            Who <span className="text-gradient">Am I?</span>
          </h2>
          <div className="h-1 w-20 bg-neon-pink rounded-full mx-auto" />
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* 3D card */}
          <div className="w-full lg:w-5/12 flex justify-center reveal-up" style={{ "--reveal-delay": "100ms" }}>
            <div className="relative">
              {/* Floating tool icons */}
              {FLOATING_ICONS.map(({ Icon, ...pos }, i) => (
                <span
                  key={i}
                  className="absolute text-neon-pink/40 text-2xl animate-float hidden lg:block"
                  style={{
                    ...pos,
                    animationDelay: `${i * 0.4}s`,
                    animationDuration: `${4 + i * 0.5}s`,
                  }}
                >
                  <Icon weight="bold" />
                </span>
              ))}

              <div className="cursor-pointer">
                <ProfileCard
                  name="Amanda Devyana"
                  title="Informatics Student"
                  handle="amandadevyna"
                  status="Available"
                  contactText="Collaborate"
                  avatarUrl="/images/image-26-03-05_01-28-36-673.webp"
                  showUserInfo={false}
                  enableTilt={true}
                  enableMobileTilt={true}
                  behindGlowEnabled={true}
                  behindGlowColor="rgba(125, 190, 255, 0.67)"
                  iconUrl="/assets/demo/iconpattern.png"
                  innerGradient="linear-gradient(145deg, #60496e8c 0%, #71C4FF44 100%)"
                  className="w-full max-w-[400px]"
                />
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="w-full lg:w-7/12 reveal-up" style={{ "--reveal-delay": "200ms" }}>
            <h3 className="text-2xl font-bold text-white mb-4">
              Amanda Devyana
            </h3>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Saya adalah mahasiswa Informatika Universitas Dian Nuswantoro
              dengan minat mendalam di bidang AI, Machine Learning, dan Data
              Science. Saat ini sedang antusias mempelajari Python, TensorFlow,
              dan teknik analisis data modern.
            </p>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Meyakini bahwa data dan kecerdasan buatan dapat memberikan dampak
              nyata. Terus mengasah keterampilan melalui proyek-proyek, kursus
              daring, serta aktif mengikuti program seperti IDCamp dari Indosat
              dan IBM SkillsBuild.
            </p>

            {/* Location row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {LOCATION_ITEMS.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="bg-white/5 border border-white/10 rounded-xl px-3 py-3 flex flex-col items-center text-center gap-1"
                >
                  <Icon weight="fill" className="text-neon-pink text-xl" />
                  <span className="text-gray-300 text-xs">{label}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="btn-outline-neon px-8 py-3 rounded-full font-semibold inline-flex items-center gap-2"
            >
              Let&apos;s Collaborate
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
