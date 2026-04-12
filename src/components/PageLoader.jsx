"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function PageLoader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    document.body.classList.add("is-loading");

    let rafId;
    const duration = 1200;
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(animate);
        return;
      }

      setDone(true);
      document.body.classList.remove("is-loading");
      window.setTimeout(() => setRemoved(true), 450);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove("is-loading");
    };
  }, []);

  if (removed) return null;

  return (
    <div className={`page-loader ${done ? "is-done" : ""}`}>
      {/* Background Watermark aesthetic */}
      <div className="absolute inset-0 z-0 opacity-[0.15] pointer-events-none">
        <Image
          src="/images/hero-bg.png"
          alt="Aesthetic Background"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="relative z-10 text-center">
        <h2 className="text-xl font-bold text-brown-dark tracking-tight mb-1">
          Amanda Devyana
        </h2>
        <p className="text-brown-soft/50 text-sm mb-6">Portfolio</p>

        {/* Progress Tracker Widget */}
        <div className="relative mx-auto" style={{ width: 'min(280px, 60vw)' }}>
          <div className="w-full h-[4px] bg-cream-deep/80 rounded-full overflow-hidden backdrop-blur-sm">
            <div className="loader-bar-fill h-full" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
