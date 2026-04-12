"use client";

import { socialLinks as social } from "@/data/social";

export default function ContactSection({ onOpenContact }) {
  return (
    <section id="contact" className="py-20 sm:py-24 relative overflow-hidden">
      {/* Seamless background band that fades from the transparent section above */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cream-warm/50 to-transparent pointer-events-none"></div>

      {/* Decorative Background Bokeh */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/15 rounded-full blur-[80px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-200/30 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-2xl mx-auto px-5 sm:px-8 text-center relative z-10">
        {/* Header */}
        <div className="reveal-up">
          <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase block mb-2">
            Contact
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-brown-dark mb-3 tracking-tight">
            Let&apos;s <span className="text-gradient">Connect</span>
          </h2>
          <div className="section-divider mt-4 mb-6" />
        </div>

        <p
          className="text-brown-soft text-base mb-8 reveal-up leading-relaxed"
          style={{ "--reveal-delay": "80ms" }}
        >
          I&apos;m open to collaboration, project discussions, or simply
          exchanging ideas about AI & technology. Feel free to reach out!
        </p>

        <button
          onClick={onOpenContact}
          className="btn-primary w-full sm:w-auto px-10 py-3.5 rounded-xl font-bold text-base reveal-up"
          style={{ "--reveal-delay": "160ms" }}
          id="contact-cta"
        >
          Say Hello 👋
        </button>

        {/* Social links */}
        <div
          className="flex justify-center gap-3 mt-10 reveal-up flex-wrap"
          style={{ "--reveal-delay": "240ms" }}
        >
          {social.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-card-bg border border-cream-deep hover:border-accent/40 hover:bg-accent/5 text-brown-soft hover:text-accent w-11 h-11 rounded-lg flex items-center justify-center text-lg transition-all duration-300"
              aria-label={label}
              id={`contact-social-${label.toLowerCase()}`}
            >
              <Icon weight="bold" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
