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
    <section id="projects" className="py-20 sm:py-24 relative overflow-hidden">
      {/* Seamless background band */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cream-warm/50 to-transparent pointer-events-none"></div>

      {/* Decorative Background Bokeh */}
      <div className="absolute top-20 left-0 w-80 h-80 bg-accent/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute -bottom-20 -right-20 w-[400px] h-[400px] bg-amber-100/40 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-10 reveal-up">
          <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase block mb-2">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-brown-dark mb-3 tracking-tight">
            My <span className="text-gradient">Projects</span>
          </h2>
          <div className="section-divider mt-4 mb-8" />
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 reveal-up" style={{ "--reveal-delay": "60ms" }}>
          <button
            onClick={() => setTab("projects")}
            className={`w-full sm:w-auto justify-center flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
              tab === "projects"
                ? "bg-accent text-white shadow-md shadow-accent/20"
                : "bg-card-bg text-brown-soft border border-cream-deep hover:border-accent/30 hover:text-brown-dark"
            }`}
            id="projects-tab-projects"
          >
            <Folder weight="bold" size={16} /> Projects
          </button>
          <button
            onClick={() => {
              setTab("certificates");
              onOpenCertificates?.();
            }}
            className={`w-full sm:w-auto justify-center flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
              tab === "certificates"
                ? "bg-accent text-white shadow-md shadow-accent/20"
                : "bg-card-bg text-brown-soft border border-cream-deep hover:border-accent/30 hover:text-brown-dark"
            }`}
            id="projects-tab-certificates"
          >
            <Certificate weight="bold" size={16} /> Certificates
          </button>
        </div>

        {/* Projects grid */}
        {tab === "projects" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((p, i) => (
              <a
                key={p.title}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group card-base overflow-hidden flex flex-col project-card-enter"
                style={{ "--enter-delay": `${i * 80}ms` }}
                id={`project-card-${i}`}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-cream-warm">
                  {p.image ? (
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-accent/30 text-5xl">
                      <Folder weight="duotone" />
                    </div>
                  )}
                  <div className="absolute top-3 left-3">
                    <span className="bg-accent text-white text-[10px] px-2.5 py-1 rounded-md font-semibold uppercase tracking-wide shadow-sm">
                      {p.badge}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-base font-bold text-brown-dark mb-2 group-hover:text-accent transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-brown-soft text-sm mb-4 flex-1 leading-relaxed">
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {p.tech.map((t) => (
                      <span
                        key={typeof t === "string" ? t : t.label}
                        className="bg-accent/[0.07] text-accent-dark text-[10px] px-2 py-0.5 rounded-md font-medium"
                      >
                        {typeof t === "string" ? t : t.label}
                      </span>
                    ))}
                  </div>
                  <span className="text-accent text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View project <ArrowRight weight="bold" size={14} />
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
