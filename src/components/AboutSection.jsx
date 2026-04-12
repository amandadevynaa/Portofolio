"use client";

import Image from "next/image";
import {
  MapPin,
  GraduationCap,
  Code,
  Sparkle,
} from "@phosphor-icons/react";

const STATS = [
  { icon: MapPin, label: "Semarang, ID", desc: "Location" },
  { icon: GraduationCap, label: "UDINUS", desc: "University" },
  { icon: Code, label: "AI & ML", desc: "Focus" },
  { icon: Sparkle, label: "Available", desc: "Status" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32 relative">
      {/* Subtle warm background band */}
      <div className="absolute inset-0 bg-cream-warm/50"></div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16 reveal-up">
          <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">
            About Me
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-brown-dark mt-3 tracking-tight">
            Get To Know <span className="text-gradient">Me Better</span>
          </h2>
          <div className="section-divider mt-5" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <div className="relative reveal-up" style={{ "--reveal-delay": "80ms" }}>
            <div className="relative aspect-[4/5] max-w-sm mx-auto rounded-2xl overflow-hidden border border-cream-deep shadow-xl">
              <Image
                src="/images/image-26-03-05_01-28-36-673.webp"
                alt="Amanda Devyana"
                fill
                className="object-cover"
              />
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-3 mt-6 max-w-sm mx-auto">
              {STATS.map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="bg-card-bg border border-cream-deep rounded-xl p-3.5 hover:border-accent-light hover:shadow-md transition-all duration-300"
                >
                  <Icon className="text-accent text-lg mb-1.5" weight="fill" />
                  <p className="text-brown-dark text-sm font-medium">{label}</p>
                  <p className="text-brown-soft/60 text-[11px]">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Content Side */}
          <div className="space-y-6 reveal-up" style={{ "--reveal-delay": "160ms" }}>
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-brown-dark mb-2 tracking-tight">
                Amanda Devyana
              </h3>
              <p className="text-accent font-semibold">
                Informatics Student · AI Enthusiast
              </p>
            </div>

            <div className="space-y-4 text-brown-soft leading-relaxed text-[15px]">
              <p>
                Saya adalah mahasiswa Informatika di Universitas Dian Nuswantoro
                dengan passion yang kuat di bidang Artificial Intelligence, Machine
                Learning, dan Data Science.
              </p>
              <p>
                Saat ini fokus mempelajari Python, TensorFlow, dan berbagai teknik
                analisis data modern. Saya percaya bahwa AI dan data dapat memberikan
                dampak positif yang signifikan untuk menyelesaikan berbagai masalah
                di dunia nyata.
              </p>
              <p>
                Aktif mengikuti berbagai program pembelajaran seperti IDCamp dari
                Indosat dan IBM SkillsBuild untuk terus mengasah kemampuan dan
                mengikuti perkembangan teknologi terkini.
              </p>
            </div>

            {/* Skills Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {["Python", "Machine Learning", "TensorFlow", "Data Analysis", "AI Development"].map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-1.5 bg-accent/[0.07] border border-accent/15 rounded-lg text-xs text-accent-dark font-medium hover:bg-accent/[0.12] transition-all duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="pt-4">
              <a
                href="#contact"
                className="btn-outline px-7 py-3 rounded-xl font-semibold inline-flex items-center gap-2 text-sm"
                id="about-connect-btn"
              >
                Let&apos;s Connect
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
