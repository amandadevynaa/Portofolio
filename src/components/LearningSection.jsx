"use client";

import { useState } from "react";
import { CaretDown } from "@phosphor-icons/react";
import { journeyItems as learning } from "@/data/learning";

export default function LearningSection() {
  const [openIdx, setOpenIdx] = useState(-1);

  const toggle = (i) => setOpenIdx((prev) => (prev === i ? -1 : i));

  return (
    <section id="learning" className="py-24 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal-up">
          <span className="text-neon-pink text-sm font-semibold tracking-widest uppercase block mb-2">
            Journey
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-3">
            Learning <span className="text-gradient">Journey</span>
          </h2>
          <div className="h-1 w-20 bg-neon-pink rounded-full mx-auto" />
        </div>

        {/* Timeline */}
        <div className="relative border-l-2 border-white/10 ml-4">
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
                  className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 transition-colors duration-300 ${
                    isOpen
                      ? "bg-neon-pink border-neon-pink shadow-[0_0_12px_rgba(255,0,127,0.5)]"
                      : "bg-dark-bg border-white/20"
                  }`}
                />

                <button
                  onClick={() => toggle(i)}
                  className="w-full text-left group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-neon-pink text-xs font-mono mb-1 block">
                        {item.period}
                      </span>
                      <h3 className="text-lg font-bold text-white group-hover:text-neon-pink transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 text-sm">{item.subtitle}</p>
                    </div>
                    <CaretDown
                      weight="bold"
                      className={`text-gray-400 group-hover:text-neon-pink transition-all duration-300 flex-shrink-0 mt-1 ${
                        isOpen ? "rotate-180 text-neon-pink" : ""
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
                    <div className="pt-4 text-gray-400 text-sm leading-relaxed">
                      {item.description}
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
