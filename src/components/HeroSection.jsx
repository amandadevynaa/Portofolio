"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";
import {
  ArrowDown,
  EnvelopeSimple,
  DownloadSimple,
  Brain,
  Cpu,
  Code,
  ChartLineUp,
} from "@phosphor-icons/react";

const PHRASES = [
  "AI & Machine Learning Enthusiast",
  "Data Scientist",
  "AI Engineer",
  "UDINUS Student",
];

export default function HeroSection() {
  const [text, setText] = useState("");
  const [isFlipped, setIsFlipped] = useState(false);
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
      className="min-h-[calc(100vh-5rem)] flex items-center relative overflow-hidden pt-28 pb-8 sm:pt-32 sm:pb-10"
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
          {/* Text */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left z-10">
            <h1 className="hero-title text-5xl sm:text-6xl lg:text-7xl font-bold mb-4">
              <span className="hero-greeting block text-gray-400 text-3xl sm:text-4xl mb-2 font-normal">
                Hello, I&apos;m
              </span>
              <span className="text-white">Amanda Devyana</span>
            </h1>
            <h2 className="hero-typing text-2xl sm:text-3xl text-neon-pink font-semibold mb-6 text-glow h-10 typing-cursor">
              {text}
            </h2>
            <p className="hero-summary text-gray-400 text-lg mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Mahasiswa Informatika Universitas Dian Nuswantoro yang sedang
              mempelajari Artificial Intelligence, Python, dan Machine Learning.
              Berfokus pada data analysis, model training, dan pengembangan
              solusi berbasis AI.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                className="btn-neon text-white px-8 py-3 rounded-full font-semibold flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                View Projects <ArrowDown weight="bold" />
              </a>
              <a
                href="#contact"
                className="btn-outline-neon px-8 py-3 rounded-full font-semibold flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                Contact Me <EnvelopeSimple weight="bold" />
              </a>
              <a
                href="#"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-3 rounded-full font-semibold flex items-center gap-2 w-full sm:basis-full sm:max-w-xs lg:basis-auto lg:max-w-none sm:w-auto justify-center transition-all duration-300 backdrop-blur-sm shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(255,255,255,0.15)]"
              >
                Download CV <DownloadSimple weight="bold" />
              </a>
            </div>
          </div>

          {/* Right Visual Element (Flip Card) */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end z-10 pt-10 lg:pt-0">
            {/* The Floating Container (handles up-down movement safely without overriding rotateY) */}
            <div className="animate-float">
              {/* Perspective Container (Interactive) */}
              <div
                className="group relative cursor-pointer w-[300px] h-[300px] sm:w-[400px] sm:h-[400px]"
                style={{ perspective: "1000px" }}
                onClick={() => setIsFlipped(!isFlipped)}
              >
                {/* Tooltip prompt bouncing above */}
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-neon-pink/10 border border-neon-pink/50 text-neon-pink text-[10px] sm:text-xs px-4 py-1.5 rounded-full animate-bounce backdrop-blur-md opacity-80 group-hover:opacity-100 transition-opacity z-20 pointer-events-none box-glow">
                  {isFlipped ? "Tap to close" : "Tap to reveal profile"}
                </div>

                {/* The 3D Rotating Shell */}
                <div
                  className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)"
                  }}
                >
                  {/* FRONT FACE: AI ORB */}
                  <div
                    className="absolute inset-0 w-full h-full flex items-center justify-center"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    {/* Animated Rings */}
                    <div className="absolute inset-0 rounded-full border border-neon-pink/30 blur-[1px] animate-[spin_12s_linear_infinite]" />
                    <div className="absolute inset-4 rounded-full border-2 border-dashed border-neon-pink/40 animate-[spin_18s_linear_infinite_reverse]" />
                    <div className="absolute inset-10 rounded-full border border-[#22d3ee]/30 blur-[1px] animate-[spin_10s_linear_infinite]" />

                    {/* Center Glowing Orb */}
                    <div className="relative w-40 h-40 sm:w-52 sm:h-52 rounded-full border border-white/20 box-glow bg-gradient-to-br from-neon-pink/20 to-[#22d3ee]/20 flex items-center justify-center backdrop-blur-md overflow-hidden transition-all duration-500 hover:shadow-[0_0_50px_rgba(255,0,127,0.5)]">
                      <div className="absolute inset-0 bg-neon-pink mix-blend-overlay filter blur-[30px] opacity-40 group-hover:opacity-70 transition-opacity duration-700" />
                      <Brain weight="duotone" className="text-white w-20 h-20 sm:w-24 sm:h-24 drop-shadow-[0_0_20px_rgba(255,255,255,0.8)] transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500" />
                    </div>

                    {/* Floating badges */}
                    <div className="hero-badge hero-badge-ai absolute top-8 -left-2 sm:-left-6 glass px-3 py-2 rounded-lg border border-neon-pink flex items-center gap-2 animate-[float_4s_ease-in-out_infinite]">
                      <Brain weight="fill" className="text-neon-pink text-xl text-glow" />
                      <span className="text-xs font-bold text-white">AI Engineer</span>
                    </div>
                    <div className="hero-badge hero-badge-ml absolute top-24 -right-4 sm:-right-8 glass px-3 py-2 rounded-lg border border-neon-pink flex items-center gap-2 animate-[float_4.8s_ease-in-out_infinite_0.2s]">
                      <Cpu weight="fill" className="text-neon-pink text-xl text-glow" />
                      <span className="text-xs font-bold text-white">Machine Learning</span>
                    </div>
                    <div className="hero-badge hero-badge-python absolute bottom-20 -right-2 sm:-right-6 glass px-3 py-2 rounded-lg border border-neon-pink flex items-center gap-2 animate-[float_5s_ease-in-out_infinite_0.5s]">
                      <Code weight="fill" className="text-neon-pink text-xl text-glow" />
                      <span className="text-xs font-bold text-white">Python</span>
                    </div>
                    <div className="hero-badge hero-badge-ds absolute bottom-12 -left-4 sm:-left-8 glass px-3 py-2 rounded-lg border border-neon-pink flex items-center gap-2 animate-[float_5.4s_ease-in-out_infinite_0.7s]">
                      <ChartLineUp weight="fill" className="text-neon-pink text-xl text-glow" />
                      <span className="text-xs font-bold text-white">Data Scientist</span>
                    </div>
                  </div>

                  {/* BACK FACE: PHOTO AVATAR */}
                  <div
                    className="absolute inset-0 w-full h-full flex items-center justify-center p-4 sm:p-8"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)"
                    }}
                  >
                    {/* Background rings for photo */}
                    <div className="absolute inset-2 rounded-full border-2 border-neon-pink opacity-50 blur-[2px] animate-[spin_8s_linear_infinite]" />
                    <div className="absolute inset-6 rounded-full border border-neon-pink opacity-30 animate-[spin_12s_linear_infinite_reverse]" />

                    <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-neon-pink box-glow bg-card-bg shadow-xl">
                      <Image
                        src="/images/whatsapp-image-2026-03-05-at-02.31.21.webp"
                        alt="Amanda Devyana Profile"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        priority
                      />
                      {/* scanline overlay onto image for premium tech feel */}
                      <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(255,0,127,0.1)_50%)] bg-[length:100%_4px] pointer-events-none opacity-40 mix-blend-screen" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 reveal-up pointer-events-none" style={{ "--reveal-delay": "420ms" }}>
        <span className="text-gray-500 text-[10px] tracking-[0.2em] uppercase">
          Scroll Down
        </span>
        <div className="scroll-cue" />
      </div>
    </section>
  );
}
