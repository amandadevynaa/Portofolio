"use client";

import { socialLinks as social } from "@/data/social";

export default function ContactSection({ onOpenContact }) {
  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Header */}
        <div className="reveal-up">
          <span className="text-neon-pink text-sm font-semibold tracking-widest uppercase block mb-2">
            Contact
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-3">
            Let&apos;s <span className="text-gradient">Connect</span>
          </h2>
          <div className="h-1 w-20 bg-neon-pink rounded-full mx-auto mb-6" />
        </div>

        <p className="text-gray-400 text-lg mb-8 reveal-up leading-relaxed" style={{ "--reveal-delay": "80ms" }}>
          Saya terbuka untuk kolaborasi, diskusi proyek, atau sekadar bertukar
          pikiran tentang AI & teknologi. Jangan ragu untuk menghubungi saya!
        </p>

        <button
          onClick={onOpenContact}
          className="btn-neon text-white px-10 py-3.5 rounded-full font-bold text-lg reveal-up"
          style={{ "--reveal-delay": "160ms" }}
        >
          Say Hello 👋
        </button>

        {/* Social links */}
        <div
          className="flex justify-center gap-4 mt-10 reveal-up"
          style={{ "--reveal-delay": "240ms" }}
        >
          {social.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/5 border border-white/10 hover:border-neon-pink/40 hover:bg-neon-pink/10 text-gray-400 hover:text-neon-pink w-12 h-12 rounded-full flex items-center justify-center text-xl transition-all duration-300"
              aria-label={label}
            >
              <Icon weight="bold" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
