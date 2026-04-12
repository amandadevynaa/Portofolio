"use client";

import { useEffect, useRef } from "react";

const TARGET_FRAME_MS = 1000 / 60; // 60fps for smooth animation

export default function SakuraCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.25);

    // Number of petals based on screen width
    const count = width < 768 ? 15 : 35;
    
    const setCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setCanvasSize();

    // Initial particles
    let particles = [];
    for (let i = 0; i < count; i++) {
        // Randomly distribute across the screen initially
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        s: Math.random() * 0.4 + 0.25, // scale
        r: Math.random() * 360, // rotation angle
        d: Math.random() * 2 * Math.PI, // drift angle
        speed: Math.random() * 1.5 + 0.7, // fall speed
        flip: Math.random() * Math.PI,
        flipSpeed: Math.random() * 0.03 + 0.015,
        driftSpeed: Math.random() * 0.02 + 0.01,
      });
    }

    const onResize = () => setCanvasSize();
    window.addEventListener("resize", onResize);

    const drawPetal = (x, y, scale, rotation, flip) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((rotation * Math.PI) / 180);
      
      // 3D flip effect
      const flipScale = Math.max(0.1, Math.abs(Math.cos(flip)));
      ctx.scale(scale, scale * flipScale);

      // SVG path for a sakura petal
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-15, -15, -25, -5, -25, 10);
      ctx.bezierCurveTo(-25, 25, -10, 32, 0, 35);
      ctx.bezierCurveTo(10, 32, 25, 25, 25, 10);
      ctx.bezierCurveTo(25, -5, 15, -15, 0, 0);
      ctx.closePath();

      // Soft pinkish/cream gradient for petal
      const gradient = ctx.createLinearGradient(-25, -15, 25, 35);
      gradient.addColorStop(0, "rgba(255, 222, 228, 0.85)"); // soft pink
      gradient.addColorStop(1, "rgba(255, 235, 240, 0.4)"); 

      ctx.fillStyle = gradient;
      ctx.fill();
      
      ctx.strokeStyle = "rgba(255, 180, 195, 0.3)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.restore();
    };

    let raf;
    let lastTime = performance.now();

    const animate = (time) => {
      raf = requestAnimationFrame(animate);

      const delta = time - lastTime;
      if (delta < TARGET_FRAME_MS) return;
      lastTime = time - (delta % TARGET_FRAME_MS);

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        
        p.y += p.speed;
        p.x += Math.sin(p.d) * 1.2;
        p.d += p.driftSpeed;
        p.r += p.speed * 0.8; 
        p.flip += p.flipSpeed;

        drawPetal(p.x, p.y, p.s, p.r, p.flip);

        // Reset petal if it falls below screen
        if (p.y > height + 40) {
          p.y = -40;
          p.x = Math.random() * width;
        }
      }
    };

    raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[5]" 
    />
  );
}
