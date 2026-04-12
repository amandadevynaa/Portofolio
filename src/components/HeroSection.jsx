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
  const phraseIdx = useRef(0);
  const letterIdx = useRef(0);
  const deleting = useRef(false);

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
    let timer;
    const loop = () => {
      const delay = tick();
      timer = setTimeout(loop, delay);
    };
    timer = setTimeout(loop, 1000);
    return () => clearTimeout(timer);
  }, [tick]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden pt-20 pb-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-pink/10 border border-neon-pink/30 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-pink opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-pink"></span>
              </span>
              <span className="text-sm text-gray-300">Available for opportunities</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
                Hi, I&apos;m <br />
                <span className="text-gradient">Amanda Devyana</span>
              </h1>
              <div className="h-12 sm:h-14">
                <p className="text-xl sm:text-2xl text-gray-400 typing-cursor">
                  {text}
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="text-lg text-gray-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Mahasiswa Informatika UDINUS yang passionate di bidang AI, Machine Learning, 
              dan Data Science. Fokus mengembangkan solusi berbasis AI yang impactful.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#projects"
                className="btn-neon text-white px-8 py-4 rounded-full font-semibold inline-flex items-center justify-center gap-2 group"
              >
                View My Work
                <ArrowRight weight="bold" className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="btn-outline-neon px-8 py-4 rounded-full font-semibold inline-flex items-center justify-center gap-2"
              >
                Get In Touch
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 justify-center lg:justify-start pt-4">
              <a
                href="https://github.com/amandadevyana"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-neon-pink hover:border-neon-pink/50 transition-all"
              >
                <GithubLogo size={24} weight="fill" />
              </a>
              <a
                href="https://linkedin.com/in/amandadevyana"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-neon-pink hover:border-neon-pink/50 transition-all"
              >
                <LinkedinLogo size={24} weight="fill" />
              </a>
              <a
                href="https://instagram.com/amandadevyana"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-neon-pink hover:border-neon-pink/50 transition-all"
              >
                <InstagramLogo size={24} weight="fill" />
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-lg">
              {/* Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/20 to-cyan-500/20 rounded-full blur-3xl opacity-50"></div>
              
              {/* Image Container */}
              <div className="relative aspect-square rounded-full overflow-hidden border-4 border-white/10 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/10 to-transparent"></div>
                <Image
                  src="/images/whatsapp-image-2026-03-05-at-02.31.21.webp"
                  alt="Amanda Devyana"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl bg-gradient-to-br from-neon-pink to-neon-dark flex items-center justify-center shadow-lg animate-float">
                <span className="text-2xl">🤖</span>
              </div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg animate-float" style={{ animationDelay: "1s" }}>
                <span className="text-2xl">💻</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs text-gray-500 uppercase tracking-wider">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-gray-600 flex justify-center p-2">
            <div className="w-1 h-3 bg-neon-pink rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
