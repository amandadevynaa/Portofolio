"use client";

import { useEffect, useRef, useState, useCallback } from "react";

export default function PageLoader() {
  const canvasRef = useRef(null);
  const [progress, setProgress] = useState(1);
  const [done, setDone] = useState(false);
  const [removed, setRemoved] = useState(false);

  const drawConstellation = useCallback((ctx, w, h, particles) => {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x <= 0 || p.x >= w) p.vx *= -1;
      if (p.y <= 0 || p.y >= h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 0, 127, 0.9)";
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(255, 0, 127, ${0.32 - dist / 500})`;
          ctx.lineWidth = 0.6;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }
  }, []);

  useEffect(() => {
    document.body.classList.add("is-loading");

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const count = window.innerWidth < 768 ? 36 : 58;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      size: Math.random() * 1.8 + 0.7,
    }));

    let raf;
    const animate = () => {
      drawConstellation(ctx, w, h, particles);
      raf = requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    let p = 1;
    const timer = setInterval(() => {
      p += 1;
      setProgress(p);
      if (p >= 100) {
        clearInterval(timer);
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", onResize);
        setDone(true);
        document.body.classList.remove("is-loading");
        setTimeout(() => setRemoved(true), 650);
      }
    }, 18);

    return () => {
      clearInterval(timer);
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.body.classList.remove("is-loading");
    };
  }, [drawConstellation]);

  if (removed) return null;

  return (
    <div className={`page-loader ${done ? "is-done" : ""}`}>
      <canvas ref={canvasRef} className="loader-canvas" />
      <div className="loader-panel">
        <p className="text-[11px] tracking-[0.25em] text-neon-pink/80 uppercase mb-2">
          Initializing Experience
        </p>
        <div className="flex items-end justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Amanda Portfolio
          </h2>
          <span className="text-2xl font-black text-neon-pink text-glow">
            {progress}%
          </span>
        </div>
        <div className="loader-track">
          <div className="loader-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
