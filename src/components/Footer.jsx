"use client";

import { Heart, GithubLogo, LinkedinLogo, InstagramLogo } from "@phosphor-icons/react";

const SOCIAL_LINKS = [
  { icon: GithubLogo, href: "https://github.com/amandadevynaa", label: "GitHub" },
  { icon: LinkedinLogo, href: "https://www.linkedin.com/in/amanda-devyana-73258938a", label: "LinkedIn" },
  { icon: InstagramLogo, href: "https://instagram.com/amandadevyanaa", label: "Instagram" },
];

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#learning", label: "Learning" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 w-full mt-10 md:mt-16 pt-24 sm:pt-32 md:pt-48 pb-4 sm:pb-6 flex flex-col justify-end overflow-hidden">
      
      {/* The Scenery Background with Seamless Fade at the Top */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center sm:bg-bottom bg-no-repeat pointer-events-none reveal-scale"
        style={{ 
          backgroundImage: "url('/images/punyaku.jpg')",
          maskImage: "linear-gradient(to bottom, transparent, black 25%, black 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, black 25%, black 100%)"
        }}
      ></div>
      
      {/* Very light smoke overlay to ensure text is visible without destroying the beautiful scenery */}
      <div 
        className="absolute inset-0 z-0 bg-white/20 backdrop-blur-[1px] pointer-events-none"
        style={{
          maskImage: "linear-gradient(to bottom, transparent, black 25%, black 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, black 25%, black 100%)"
        }}
      ></div>

      {/* Footer Content */}
      <div className="relative z-20 w-full px-6 md:px-12 lg:px-20 2xl:px-32 mb-0 sm:mb-2 text-white/90">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end text-center md:text-left">
          
          {/* Brand */}
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-brown-dark tracking-tight">
              Amanda <span className="text-accent">Devyana</span>
            </h3>
            <p className="text-brown-dark/80 text-sm font-medium">
              AI & Machine Learning Enthusiast
            </p>
          </div>

          {/* Menu / Links */}
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {NAV_LINKS.map(link => (
               <a 
                 key={link.label} 
                 href={link.href} 
                 className="text-brown-dark font-bold text-sm tracking-wide hover:text-accent hover:scale-105 transition-all"
               >
                 {link.label}
               </a>
            ))}
          </div>

          {/* Copyright & Social */}
          <div className="text-center md:text-right">
            <div className="flex items-center justify-center md:justify-end gap-3 mb-4">
              {SOCIAL_LINKS.map(link => (
                <a 
                  key={link.label} 
                  href={link.href} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-brown-dark hover:text-accent transition-colors bg-white/60 p-2 rounded-full border border-brown-soft/20 hover:bg-white hover:shadow-sm shadow-sm"
                  aria-label={link.label}
                >
                  <link.icon size={20} weight="fill" />
                </a>
              ))}
            </div>
            <p className="text-brown-dark/90 text-sm flex items-center justify-center md:justify-end gap-1.5 font-semibold">
              Made with <Heart weight="fill" className="text-accent" size={14} /> by Amanda
            </p>
            <p className="text-brown-dark/70 text-xs mt-1 font-medium">
              &copy; {new Date().getFullYear()} All rights reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
