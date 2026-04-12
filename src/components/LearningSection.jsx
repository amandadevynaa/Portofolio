"use client";

import { useState } from "react";
import { CaretDown } from "@phosphor-icons/react";
import { journeyItems as learning } from "@/data/learning";

export default function LearningSection() {
  const [openIdx, setOpenIdx] = useState(-1);

  const toggle = (i) => setOpenIdx((prev) => (prev === i ? -1 : i));

  return (
    <section id="learning" className="py-24 relative overflow-hidden">
      {/* Decorative Background Bokeh */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] h-[500px] bg-rose-100/30 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-3xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-14 reveal-up">
          <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase block mb-2">
            Journey
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-brown-dark mb-3 tracking-tight">
            Learning <span className="text-gradient">Journey</span>
          </h2>
          <div className="section-divider mt-4" />
        </div>

        {/* Timeline */}
        <div className="relative border-l-2 border-cream-deep ml-4">
          {learning.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <div
                key={item.title}
                className="journey-item reveal-up mb-8 pl-8 relative"
                style={{ "--reveal-delay": `${i * 100}ms` }}
              >
                {/* Dot */}
                <div
                  className={`absolute -left-[7px] top-1.5 w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                    isOpen
                      ? "bg-accent border-accent shadow-[0_0_6px_rgba(139,105,20,0.3)]"
                      : "bg-cream border-cream-deep"
                  }`}
                />

                <button
                  onClick={() => toggle(i)}
                  className="w-full text-left group"
                  id={`learning-item-${i}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-accent text-xs font-mono mb-1 block">
                        {item.period}
                      </span>
                      <h3 className="text-base font-bold text-brown-dark group-hover:text-accent transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-brown-soft/70 text-sm">{item.subtitle}</p>
                    </div>
                    <CaretDown
                      weight="bold"
                      size={16}
                      className={`text-brown-soft/40 group-hover:text-accent transition-all duration-300 flex-shrink-0 mt-1 ${
                        isOpen ? "rotate-180 text-accent" : ""
                      }`}
                    />
                  </div>
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pt-3 text-brown-soft text-sm leading-relaxed">
                      {item.description}
                      {item.certificate && (
                        <div className="mt-4 pt-3 border-t border-cream-deep/60">
                          <p className="text-xs font-semibold tracking-wide text-brown-dark/70 mb-2 uppercase">Sertifikat Kelulusan</p>
                          <div className="bg-cream p-1.5 rounded-lg border border-cream-deep inline-block shadow-sm hover:shadow-md transition-shadow">
                            <img src={item.certificate} alt="Sertifikat" className="max-w-[320px] w-full h-auto rounded pointer-events-none" />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
