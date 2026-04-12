"use client";

import {
  MapPin,
  GraduationCap,
  Code,
  Sparkle,
} from "@phosphor-icons/react";
import ProfileCard from "./ProfileCard";

const STATS = [
  { icon: MapPin, label: "Semarang, Indonesia", desc: "Location" },
  { icon: GraduationCap, label: "UDINUS", desc: "University" },
  { icon: Code, label: "AI & ML", desc: "Focus" },
  { icon: Sparkle, label: "Available", desc: "Status" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 lg:py-32 relative">
      {/* Subtle warm background band - faded at both top and bottom to prevent sharp boundaries */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cream-warm/50 to-transparent pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16 reveal-up">
          <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">
            About Me
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-brown-dark mt-3 tracking-tight">
            Get To Know <span className="text-gradient">Me Better</span>
          </h2>
          <div className="section-divider mt-5" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <div className="relative reveal-up" style={{ "--reveal-delay": "80ms" }}>
            <div className="max-w-sm mx-auto">
              <ProfileCard 
                onContactClick={() => {
                  document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' });
                }}
              />
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 max-w-sm mx-auto">
              {STATS.map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="bg-card-bg border border-cream-deep rounded-xl p-3.5 hover:border-accent-light hover:shadow-md transition-all duration-300"
                >
                  <Icon className="text-accent text-lg mb-1.5" weight="fill" />
                  <p className="text-brown-dark text-sm font-medium">{label}</p>
                  <p className="text-brown-soft/80 text-[11px]">{desc}</p>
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

            <div className="space-y-4 text-brown-soft leading-relaxed text-[16px]">
              <p>
                Informatics student at Dian Nuswantoro University with a strong interest in Artificial Intelligence, Machine Learning, and Data Science. Experienced in using Python and TensorFlow for data processing and analysis to develop relevant and impactful solutions.
              </p>
              <p>
                I believe that leveraging AI and data can create meaningful solutions to real-world problems. Currently, I am actively enhancing my skills through programs such as IDCamp at Dicoding and IBM SkillsBuild to stay up-to-date with the latest technological advancements.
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
                className="btn-outline w-full sm:w-auto px-7 py-3 rounded-xl font-semibold inline-flex items-center justify-center gap-2 text-sm"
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
