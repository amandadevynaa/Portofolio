"use client";

import { skillCategories as skills } from "@/data/skills";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal-up">
          <span className="text-neon-pink text-sm font-semibold tracking-widest uppercase block mb-2">
            Skills
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-3">
            Tech <span className="text-gradient">Stack</span>
          </h2>
          <div className="h-1 w-20 bg-neon-pink rounded-full mx-auto" />
        </div>

        <div className="skills-shell grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
          {skills.map((cat, ci) => (
            <div
              key={cat.title}
              className="group reveal-up bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-neon-pink/40 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(255,0,127,0.15)] transition-all duration-300"
              style={{ "--reveal-delay": `${ci * 80}ms` }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="bg-neon-pink/10 text-neon-pink rounded-xl w-12 h-12 flex items-center justify-center text-2xl">
                  {(() => { const Icon = cat.badges[0]?.Icon; return Icon ? <Icon weight="duotone" /> : null; })()}
                </div>
                <div>
                  <span className="text-neon-pink text-xs font-mono opacity-60">
                    {cat.number}
                  </span>
                  <h3 className="text-lg font-bold text-white group-hover:text-neon-pink transition-colors duration-300 leading-tight">
                    {cat.title}
                  </h3>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.badges.map((b) => (
                  <span
                    key={b.label}
                    className="bg-white/5 border border-white/10 text-gray-300 px-3 py-1 rounded-full text-xs font-medium hover:bg-neon-pink/10 hover:border-neon-pink/40 hover:text-neon-pink transition-all duration-300 flex items-center gap-1.5 cursor-default hover:scale-105"
                  >
                    {b.Icon && <b.Icon size={14} weight="bold" />}
                    {b.label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
