"use client";

import { skillCategories as skills } from "@/data/skills";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-24 relative overflow-hidden">
      {/* Decorative Background Bokeh */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-light/15 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-rose-200/30 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-14 reveal-up">
          <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase block mb-2">
            Skills
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-brown-dark mb-3 tracking-tight">
            Tech <span className="text-gradient">Stack</span>
          </h2>
          <div className="section-divider mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
          {skills.map((cat, ci) => (
            <div
              key={cat.title}
              className="group reveal-up card-base p-5 sm:p-6"
              style={{ "--reveal-delay": `${ci * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="bg-accent/10 text-accent rounded-xl w-11 h-11 flex items-center justify-center text-xl">
                  {(() => { const Icon = cat.badges[0]?.Icon; return Icon ? <Icon weight="duotone" /> : null; })()}
                </div>
                <div>
                  <span className="text-accent/50 text-[10px] font-mono block leading-none mb-0.5">
                    {cat.number}
                  </span>
                  <h3 className="text-base font-bold text-brown-dark group-hover:text-accent transition-colors duration-300 leading-tight">
                    {cat.title}
                  </h3>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.badges.map((b) => (
                  <span
                    key={b.label}
                    className="bg-cream-warm border border-cream-deep text-brown-soft px-3 py-1.5 rounded-lg text-[11px] font-medium hover:bg-accent/10 hover:border-accent/25 hover:text-accent transition-all duration-300 flex items-center gap-1.5 cursor-default"
                  >
                    {b.Icon && <b.Icon size={13} weight="bold" />}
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
