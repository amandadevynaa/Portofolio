"use client";

import { useState, useEffect } from "react";
import { List, Sparkle } from "@phosphor-icons/react";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#learning", label: "Learning Journey" },
];

export default function Navbar({ onContactClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      id="navbar"
      className="fixed inset-x-0 top-0 z-[100] px-3 pt-3 sm:px-4"
    >
      <div
        className={`navbar-shell max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-300 ${
          scrolled ? "is-scrolled" : ""
        }`}
      >
        <div className="flex items-center justify-between h-18 sm:h-20">
          <a
            href="#home"
            className="flex items-center gap-3 text-sm sm:text-base"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-neon-pink shadow-[0_0_30px_rgba(255,0,127,0.18)]">
              <Sparkle weight="fill" size={18} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[0.68rem] uppercase tracking-[0.35em] text-white/45">
                Portfolio
              </span>
              <span className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                Amanda <span className="text-neon-pink">Devyana</span>
              </span>
            </span>
          </a>

          {/* Desktop */}
          <div className="hidden md:flex md:items-center md:gap-4">
            <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-2 backdrop-blur-md">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-gray-300 transition-all hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <button
              onClick={onContactClick}
              className="btn-neon rounded-full px-5 py-2.5 text-sm font-semibold text-white"
            >
              Contact
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden rounded-2xl border border-white/10 bg-white/5 p-2 text-gray-200 transition-colors hover:text-neon-pink focus:outline-none"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <List size={30} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden mx-auto mt-3 max-w-7xl px-1">
          <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#090912]/90 p-3 shadow-[0_22px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl">
            <div className="mb-3 rounded-2xl border border-neon-pink/20 bg-neon-pink/8 px-4 py-3 text-sm text-white/75">
              Available for internship, collaboration, and AI project discussion.
            </div>
            <div className="flex flex-col items-stretch gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-2xl px-4 py-3 text-base font-medium text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => { setMenuOpen(false); onContactClick?.(); }}
              className="btn-neon mt-2 rounded-2xl px-4 py-3 text-base font-semibold text-white"
            >
              Contact
            </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
