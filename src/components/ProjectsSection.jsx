"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Certificate,
  Folder,
} from "@phosphor-icons/react";
import { projects } from "@/data/projects";

export default function ProjectsSection({ onOpenCertificates }) {
  const [tab, setTab] = useState("projects");

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 reveal-up">
          <span className="text-neon-pink text-sm font-semibold tracking-widest uppercase block mb-2">
            Portfolio
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-3">
            My <span className="text-gradient">Projects</span>
          </h2>
          <div className="h-1 w-20 bg-neon-pink rounded-full mx-auto mb-8" />
        </div>

        {/* Tabs */}
        <div className="projects-switch flex justify-center gap-4 mb-10 reveal-up" style={{ "--reveal-delay": "60ms" }}>
          <button
            onClick={() => setTab("projects")}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${tab === "projects"
                ? "bg-neon-pink text-white shadow-[0_0_20px_rgba(255,0,127,0.4)]"
                : "bg-white/5 text-gray-400 border border-white/10 hover:border-neon-pink/40"
              }`}
          >
            <Folder weight="bold" /> Projects
          </button>
          <button
            onClick={() => {
              setTab("certificates");
              onOpenCertificates?.();
            }}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${tab === "certificates"
                ? "bg-neon-pink text-white shadow-[0_0_20px_rgba(255,0,127,0.4)]"
                : "bg-white/5 text-gray-400 border border-white/10 hover:border-neon-pink/40"
              }`}
          >
            <Certificate weight="bold" /> Certificates
          </button>
        </div>

        {/* Projects grid */}
        {tab === "projects" && (
          <div className="projects-shell grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <a
                key={p.title}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group animate-[fadeIn_0.5s_ease] bg-card-bg border border-white/10 rounded-2xl overflow-hidden hover:border-neon-pink/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(255,0,127,0.15)] flex flex-col"
                style={{ animationFillMode: "both", animationDelay: `${i * 100}ms` }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-white/5">
                  {p.image ? (
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-neon-pink text-5xl">
                      <Folder weight="duotone" />
                    </div>
                  )}
                  <div className="absolute top-3 left-3">
                    <span className="bg-neon-pink/90 text-white text-[10px] px-2 py-1 rounded-full font-semibold uppercase tracking-wide">
                      {p.badge}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-neon-pink transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 flex-1 leading-relaxed">
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {p.tech.map((t) => (
                      <span
                        key={typeof t === "string" ? t : t.label}
                        className="bg-neon-pink/10 text-neon-pink text-[10px] px-2 py-0.5 rounded-full"
                      >
                        {typeof t === "string" ? t : t.label}
                      </span>
                    ))}
                  </div>
                  <span className="text-neon-pink text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View project <ArrowRight weight="bold" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
