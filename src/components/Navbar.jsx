"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { List, X } from "@phosphor-icons/react";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#learning", label: "Learning" },
];

export default function Navbar({ onContactClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 50);

      // Hide if scrolling down and passed 100px
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/85 backdrop-blur-xl border-b border-cream-deep/60 shadow-sm"
          : "bg-transparent"
      } ${hidden ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"}`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group" id="nav-logo">
            <div className="relative w-10 h-10 rounded-full overflow-hidden shadow-sm border border-cream-deep/60 bg-cream">
              <Image 
                src="/images/logo.jpg" 
                alt="Logo" 
                fill 
                className="object-cover"
                sizes="40px"
                priority
              />
            </div>
            <span className="text-brown-dark font-semibold text-base hidden sm:block tracking-tight">
              Amanda<span className="text-accent"> Devyana</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-brown-soft hover:text-brown-dark px-3.5 py-2 rounded-lg transition-colors text-sm font-medium hover:bg-cream-warm"
                id={`nav-link-${link.label.toLowerCase()}`}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={onContactClick}
              className="btn-primary ml-3 px-5 py-2 rounded-lg text-sm font-semibold"
              id="nav-contact-btn"
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden w-10 h-10 rounded-lg bg-cream-warm border border-cream-deep flex items-center justify-center text-brown-soft hover:text-brown-dark hover:bg-cream-deep transition-all"
            aria-label="Toggle menu"
            id="nav-mobile-toggle"
          >
            {menuOpen ? <X size={22} /> : <List size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-cream/95 backdrop-blur-xl border-t border-cream-deep px-5 py-3 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-3 rounded-lg text-brown-soft hover:text-brown-dark hover:bg-cream-warm transition-colors text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => {
              setMenuOpen(false);
              onContactClick?.();
            }}
            className="w-full btn-primary px-4 py-3 rounded-lg font-semibold text-sm mt-2"
          >
            Contact
          </button>
        </div>
      </div>
    </nav>
  );
}
