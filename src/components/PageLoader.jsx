"use client";

import { useEffect, useMemo, useState } from "react";

const LOADER_STARS = [
  { top: "16%", left: "10%", size: "sm" },
  { top: "24%", left: "20%", size: "xs" },
  { top: "38%", left: "14%", size: "md" },
  { top: "64%", left: "18%", size: "xs" },
  { top: "18%", left: "76%", size: "sm" },
  { top: "32%", left: "84%", size: "xs" },
  { top: "58%", left: "80%", size: "md" },
  { top: "72%", left: "70%", size: "xs" },
  { top: "76%", left: "30%", size: "sm" },
  { top: "52%", left: "8%", size: "xs" },
];

const LOADER_LINES = [
  { top: "19%", left: "11%", width: "11%", rotate: "28deg" },
  { top: "27%", left: "18%", width: "14%", rotate: "64deg" },
  { top: "67%", left: "19%", width: "13%", rotate: "48deg" },
  { top: "22%", left: "75%", width: "10%", rotate: "58deg" },
  { top: "37%", left: "82%", width: "12%", rotate: "96deg" },
  { top: "68%", left: "68%", width: "14%", rotate: "148deg" },
];

export default function PageLoader() {
  const [progress, setProgress] = useState(1);
  const [done, setDone] = useState(false);
  const [removed, setRemoved] = useState(false);

  const stageLabel = useMemo(() => {
    if (progress < 28) return "Preparing interface";
    if (progress < 62) return "Loading visuals";
    if (progress < 88) return "Syncing content";
    return "Ready to launch";
  }, [progress]);

  useEffect(() => {
    document.body.classList.add("is-loading");

    let rafId;
    let lastProgress = 1;
    const duration = 1650;
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      const nextProgress = Math.max(1, Math.min(100, Math.round(eased * 100)));

      if (nextProgress !== lastProgress) {
        lastProgress = nextProgress;
        setProgress(nextProgress);
      }

      if (ratio < 1) {
        rafId = requestAnimationFrame(animate);
        return;
      }

      setDone(true);
      document.body.classList.remove("is-loading");
      window.setTimeout(() => setRemoved(true), 520);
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
      <div className="loader-constellation" aria-hidden="true">
        {LOADER_LINES.map((line, index) => (
          <span
            key={`line-${index}`}
            className="loader-constellation-line"
            style={{
              top: line.top,
              left: line.left,
              width: line.width,
              transform: `rotate(${line.rotate})`,
            }}
          />
        ))}
        {LOADER_STARS.map((star, index) => (
          <span
            key={`star-${index}`}
            className={`loader-star loader-star-${star.size}`}
            style={{ top: star.top, left: star.left }}
          />
        ))}
      </div>

      <div className="loader-panel">
        <div className="loader-orbit loader-orbit-one" />
        <div className="loader-orbit loader-orbit-two" />
        <div className="loader-core" aria-hidden="true">
          <span className="loader-core-dot loader-core-dot-one" />
          <span className="loader-core-dot loader-core-dot-two" />
          <span className="loader-core-ring" />
        </div>

        <div className="loader-copy">
          <p className="mb-2 text-[11px] uppercase tracking-[0.32em] text-neon-pink/80">
            {stageLabel}
          </p>
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-white sm:text-2xl">
                Amanda Portfolio
              </h2>
              <p className="mt-1 text-sm text-white/50">
                Clean visuals, lighter motion, faster entry.
              </p>
            </div>
            <span className="loader-progress-value text-2xl font-black text-neon-pink text-glow">
              {progress}%
            </span>
          </div>

          <div className="loader-track">
            <div className="loader-fill" style={{ width: `${progress}%` }} />
          </div>

          <div className="loader-ticks" aria-hidden="true">
            <span className={progress > 18 ? "is-active" : ""} />
            <span className={progress > 42 ? "is-active" : ""} />
            <span className={progress > 68 ? "is-active" : ""} />
            <span className={progress > 92 ? "is-active" : ""} />
          </div>
        </div>
      </div>
    </div>
  );
}
