"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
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

const COLOR_THEMES = [
  { c1: "#ff007f", c2: "#ff5fa7" },
  { c1: "#00d4ff", c2: "#0090ff" },
  { c1: "#7c3aed", c2: "#c084fc" },
  { c1: "#00ff88", c2: "#00cc6a" },
];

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
  const cardRef = useRef(null);
  const [colorIdx, setColorIdx] = useState(0);
  const theme = COLOR_THEMES[colorIdx];

  const handlePointerMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    card.style.setProperty("--mx", `${x * 14}deg`);
    card.style.setProperty("--my", `${-y * 14}deg`);
  }, []);

  const handlePointerLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--mx", "0deg");
    card.style.setProperty("--my", "0deg");
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--c1", theme.c1);
    card.style.setProperty("--c2", theme.c2);
  }, [theme]);

  const cycleColor = () =>
    setColorIdx((i) => (i + 1) % COLOR_THEMES.length);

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

              <div
                ref={cardRef}
                className="about-profile-card cursor-pointer"
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                onClick={cycleColor}
                style={{ "--c1": theme.c1, "--c2": theme.c2 }}
              >
                <Image
                  src="/images/image-26-03-05_01-28-36-673.webp"
                  alt="Amanda Devyana About"
                  width={400}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-gray-500 text-xs text-center mt-3 italic">
                Click to change color theme ✦
              </p>
            </div>
          </div>

          {/* Text */}
          <div className="w-full lg:w-7/12 reveal-up" style={{ "--reveal-delay": "200ms" }}>
            <h3 className="text-2xl font-bold text-white mb-4">
              Amanda Devyana Putri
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
