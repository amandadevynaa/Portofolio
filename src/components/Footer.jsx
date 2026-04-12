"use client";

import { Heart, GithubLogo, LinkedinLogo, InstagramLogo } from "@phosphor-icons/react";

const SOCIAL_LINKS = [
  { icon: GithubLogo, href: "https://github.com/amandadevynaa", label: "GitHub" },
  { icon: LinkedinLogo, href: "https://www.linkedin.com/in/amanda-devyana-73258938a", label: "LinkedIn" },
  { icon: InstagramLogo, href: "https://instagram.com/amandadevyanaa", label: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="relative py-8 z-10 bg-cream/90 border-t border-cream-deep/60 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-bold text-brown-dark tracking-tight mb-0.5">
              Amanda <span className="text-accent">Devyana</span>
            </h3>
            <p className="text-brown-soft/70 text-sm">
              AI & Machine Learning Enthusiast
            </p>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-brown-soft/80 text-sm flex items-center justify-center md:justify-end gap-1.5">
              Made with <Heart weight="fill" className="text-accent" size={14} /> by Amanda
            </p>
            <p className="text-brown-soft/50 text-xs mt-0.5">
              &copy; {new Date().getFullYear()} All rights reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
