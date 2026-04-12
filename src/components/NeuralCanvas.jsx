"use client";

import { useEffect, useRef } from "react";

const TARGET_FRAME_MS = 1000 / 20;

export default function NeuralCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    const count = width < 768 ? 12 : 22;
    let isVisible = true;
    let isInView = true;

    // Intersection Observer to pause when not in view
    const observer = new IntersectionObserver((entries) => {
      isInView = entries[0].isIntersecting;
    }, { threshold: 0.1 });
    observer.observe(canvas);

    const setCanvasSize = () => {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setCanvasSize();

    const makeParticle = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.08,
      vy: (Math.random() - 0.5) * 0.08,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.12 + 0.04,
    });

    let particles = Array.from({ length: count }, makeParticle);

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      setCanvasSize();
      particles = Array.from({ length: count }, makeParticle);
    };

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
    };

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibilityChange);

    let raf;
    let lastFrame = 0;
    const animate = (now) => {
      if (!isVisible || !isInView) {
        raf = requestAnimationFrame(animate);
        return;
      }

      if (now - lastFrame < TARGET_FRAME_MS) {
        raf = requestAnimationFrame(animate);
        return;
      }

      lastFrame = now;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139, 105, 20, ${p.opacity})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10 opacity-30"
    />
  );
}
