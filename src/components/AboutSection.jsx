"use client";

import Image from "next/image";
import {
  MapPin,
  GraduationCap,
  Code,
  Sparkle,
} from "@phosphor-icons/react";

const STATS = [
  { icon: MapPin, label: "Semarang, ID", color: "text-neon-pink" },
  { icon: GraduationCap, label: "UDINUS", color: "text-cyan-400" },
  { icon: Code, label: "AI & ML", color: "text-purple-400" },
  { icon: Sparkle, label: "Available", color: "text-green-400" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-neon-pink text-sm font-semibold tracking-wider uppercase">
            About Me
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-4">
            Get To Know <span className="text-gradient">Me Better</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative aspect-square max-w-md mx-auto rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/20 via-transparent to-cyan-500/20"></div>
              <Image
                src="/images/image-26-03-05_01-28-36-673.webp"
                alt="Amanda Devyana"
                fill
                className="object-cover"
              />
            </div>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4 mt-8 max-w-md mx-auto">
              {STATS.map(({ icon: Icon, label, color }) => (
                <div
                  key={label}
                  className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm hover:bg-white/10 transition-colors"
                >
                  <Icon className={`${color} text-2xl mb-2`} weight="fill" />
                  <p className="text-gray-300 text-sm font-medium">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Content Side */}
          <div className="space-y-6">
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">
                Amanda Devyana Putri
              </h3>
              <p className="text-xl text-neon-pink font-semibold mb-6">
                Informatics Student | AI Enthusiast
              </p>
            </div>

            <div className="space-y-4 text-gray-400 leading-relaxed">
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
            <div className="flex flex-wrap gap-3 pt-4">
              {["Python", "Machine Learning", "TensorFlow", "Data Analysis", "AI Development"].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-neon-pink/10 border border-neon-pink/30 rounded-full text-sm text-gray-300"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="pt-6">
              <a
                href="#contact"
                className="btn-outline-neon px-8 py-3 rounded-full font-semibold inline-flex items-center gap-2"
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
