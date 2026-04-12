"use client";


export default function ContactSection({ onOpenContact }) {
  return (
    <section id="contact" className="py-20 sm:py-24 relative overflow-hidden">
      {/* Seamless background band that fades from the transparent section above */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cream-warm/50 to-transparent pointer-events-none"></div>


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
      </div>    </section>
  );
}
