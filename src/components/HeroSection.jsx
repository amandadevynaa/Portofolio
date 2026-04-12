"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";
import {
  ArrowRight,
  GithubLogo,
  LinkedinLogo,
  InstagramLogo,
} from "@phosphor-icons/react";

const PHRASES = [
  "AI & Machine Learning Enthusiast",
  "Data Scientist",
  "AI Engineer",
  "UDINUS Student",
];

export default function HeroSection() {
  const [text, setText] = useState("");
  const [animateTyping, setAnimateTyping] = useState(true);
  const phraseIdx = useRef(0);
  const letterIdx = useRef(0);
  const deleting = useRef(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncTypingMode = () => {
      const shouldAnimate = !media.matches;
      setAnimateTyping(shouldAnimate);

      if (!shouldAnimate) {
        setText(PHRASES[0]);
        phraseIdx.current = 0;
        letterIdx.current = 0;
        deleting.current = false;
      }
    };

    syncTypingMode();

    if (media.addEventListener) {
      media.addEventListener("change", syncTypingMode);
      return () => media.removeEventListener("change", syncTypingMode);
    }

    media.addListener(syncTypingMode);
    return () => media.removeListener(syncTypingMode);
  }, []);

  const tick = useCallback(() => {
    const phrase = PHRASES[phraseIdx.current];

    if (deleting.current) {
      letterIdx.current -= 1;
    } else {
      letterIdx.current += 1;
    }

    setText(phrase.substring(0, letterIdx.current));

    let speed = deleting.current ? 50 : 100;

    if (!deleting.current && letterIdx.current === phrase.length) {
      speed = 2000;
      deleting.current = true;
    } else if (deleting.current && letterIdx.current === 0) {
      deleting.current = false;
      phraseIdx.current = (phraseIdx.current + 1) % PHRASES.length;
      speed = 500;
    }

    return speed;
  }, []);

  useEffect(() => {
    if (!animateTyping) return;

    let timer;
    const loop = () => {
      const delay = tick();
      timer = setTimeout(loop, delay);
    };
    timer = setTimeout(loop, 1000);
    return () => clearTimeout(timer);
  }, [animateTyping, tick]);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden"
    >
      {/* Anime Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          className="object-cover"
          priority
          quality={80}
          sizes="100vw"
        />
        {/* Cream overlay to blend with site background */}
        <div className="absolute inset-0 bg-gradient-to-b from-cream/30 via-cream/10 to-cream"></div>
        {/* Extra bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-cream to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 text-center pt-24 pb-20 sm:pt-24 sm:pb-24">
        {/* Greeting */}
        <p className="text-lg sm:text-xl text-brown-soft font-normal mb-3">
          Hello, I&apos;m
        </p>

        {/* Name */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-brown-dark leading-[1.05] tracking-tight mb-4">
          Amanda <span className="text-gradient">Devyana</span>
        </h1>

        {/* Typing Text */}
        <div className="h-10 sm:h-12 w-full flex items-center justify-center mb-6">
          <p className={`w-[min(92vw,34ch)] text-center text-lg sm:text-xl font-bold text-vibrant-animate ${animateTyping ? "typing-cursor" : ""}`}>
            {text || "\u00A0"}
          </p>
        </div>

        {/* Description */}
        <p className="text-base sm:text-lg text-brown-soft leading-relaxed max-w-xl mx-auto mb-10 font-normal">
          An Informatics student at UDINUS who is passionate about AI, Machine
          Learning, and Data Science. Building AI-based solutions with real impact.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8 sm:mb-10">
          <a
            href="#projects"
            className="btn-primary w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold inline-flex items-center justify-center gap-2 group text-sm"
            id="hero-cta-projects"
          >
            View My Work
            <ArrowRight weight="bold" size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="#about"
            className="btn-outline w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold inline-flex items-center justify-center gap-2 text-sm"
            id="hero-cta-about"
          >
            About Me
          </a>
        </div>

        {/* Social Links */}
        <div className="flex gap-3 justify-center flex-wrap">
          {[
            { icon: GithubLogo, href: "https://github.com/amandadevynaa", label: "GitHub" },
            { icon: LinkedinLogo, href: "https://www.linkedin.com/in/amanda-devyana-73258938a", label: "LinkedIn" },
            { icon: InstagramLogo, href: "https://instagram.com/amandadevyanaa", label: "Instagram" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-card-bg/80 backdrop-blur-md border border-cream-deep shadow-sm flex items-center justify-center text-brown-soft hover:text-accent hover:border-accent/40 transition-all duration-300"
              aria-label={label}
              id={`hero-social-${label.toLowerCase()}`}
            >
              <Icon size={20} weight="fill" />
            </a>
          ))}
        </div>
      </div>

    </section>
  );
}
