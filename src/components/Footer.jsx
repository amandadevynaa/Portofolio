"use client";

import { Heart, GithubLogo, LinkedinLogo, InstagramLogo } from "@phosphor-icons/react";

const SOCIAL_LINKS = [
  { icon: GithubLogo, href: "https://github.com/amandadevyana", label: "GitHub" },
  { icon: LinkedinLogo, href: "https://linkedin.com/in/amandadevyana", label: "LinkedIn" },
  { icon: InstagramLogo, href: "https://instagram.com/amandadevyana", label: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-dark-bg/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-white mb-2">
              Amanda <span className="text-neon-pink">Devyana</span>
            </h3>
            <p className="text-gray-400 text-sm">
              AI & Machine Learning Enthusiast
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-4">
            {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-neon-pink hover:border-neon-pink/50 transition-all"
                aria-label={label}
              >
                <Icon size={20} weight="fill" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-gray-500 text-sm flex items-center justify-center md:justify-end gap-1.5">
              Made with <Heart weight="fill" className="text-neon-pink" /> by Amanda
            </p>
            <p className="text-gray-600 text-xs mt-1">
              &copy; {new Date().getFullYear()} All rights reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
