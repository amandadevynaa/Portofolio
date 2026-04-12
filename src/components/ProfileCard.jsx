"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import "./ProfileCard.css";

const ProfileCard = ({
  avatarUrl = "/images/amanda.png",
  className = "",
}) => {
  const cardRef = useRef(null);
  const wrapRef = useRef(null);
  const rafRef = useRef(0);
  const latestPointRef = useRef(null);
  const [enableTilt, setEnableTilt] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncTiltMode = () => setEnableTilt(!media.matches);

    syncTiltMode();

    if (media.addEventListener) {
      media.addEventListener("change", syncTiltMode);
      return () => media.removeEventListener("change", syncTiltMode);
    }

    media.addListener(syncTiltMode);
    return () => media.removeListener(syncTiltMode);
  }, []);

  const setCardActive = (active) => {
    if (!wrapRef.current) return;
    wrapRef.current.classList.toggle("is-active", active);
  };

  const resetTilt = () => {
    if (cardRef.current) {
      cardRef.current.style.setProperty("--rotate-x", "0deg");
      cardRef.current.style.setProperty("--rotate-y", "0deg");
    }
    setCardActive(false);
  };

  const applyTilt = (clientX, clientY) => {
    if (!enableTilt || !cardRef.current || !wrapRef.current) return;

    const rect = wrapRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Dynamic angles (limited range for smoothness)
    const rotateX = ((y - centerY) / centerY) * -15; // Max 15deg
    const rotateY = ((x - centerX) / centerX) * 15; // Max 15deg

    // Pointer positions for glow/shine
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;

    // Apply styles directly to DOM to avoid React re-renders on every frame
    cardRef.current.style.setProperty("--rotate-x", `${rotateX}deg`);
    cardRef.current.style.setProperty("--rotate-y", `${rotateY}deg`);
    wrapRef.current.style.setProperty("--pointer-x", `${px}%`);
    wrapRef.current.style.setProperty("--pointer-y", `${py}%`);
  };

  const queueTilt = (clientX, clientY) => {
    if (!enableTilt) return;
    latestPointRef.current = { clientX, clientY };

    if (rafRef.current) return;

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const point = latestPointRef.current;
      if (!point) return;
      applyTilt(point.clientX, point.clientY);
    });
  };

  useEffect(() => {
    if (enableTilt) return;

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    latestPointRef.current = null;
    if (cardRef.current) {
      cardRef.current.style.setProperty("--rotate-x", "0deg");
      cardRef.current.style.setProperty("--rotate-y", "0deg");
    }
    if (wrapRef.current) {
      wrapRef.current.classList.remove("is-active");
    }
  }, [enableTilt]);

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerEnter = () => {
    if (!enableTilt) return;
    setCardActive(true);
  };

  const handlePointerMove = (e) => {
    if (!enableTilt) return;
    queueTilt(e.clientX, e.clientY);
    if (e.pointerType !== "mouse") {
      setCardActive(true);
    }
  };

  const handlePointerLeave = () => {
    if (!enableTilt) return;
    resetTilt();
  };

  const handlePointerDown = (e) => {
    if (!enableTilt) return;
    setCardActive(true);
    queueTilt(e.clientX, e.clientY);
  };

  const handlePointerUp = (e) => {
    if (!enableTilt || e.pointerType === "mouse") return;
    resetTilt();
  };

  return (
    <div
      ref={wrapRef}
      className={`pc-card-wrapper ${className}`.trim()}
      onPointerEnter={enableTilt ? handlePointerEnter : undefined}
      onPointerMove={enableTilt ? handlePointerMove : undefined}
      onPointerLeave={enableTilt ? handlePointerLeave : undefined}
      onPointerDown={enableTilt ? handlePointerDown : undefined}
      onPointerUp={enableTilt ? handlePointerUp : undefined}
      onPointerCancel={enableTilt ? handlePointerLeave : undefined}
    >
      <div className="pc-behind" />
      <div className="pc-card-shell">
        <section ref={cardRef} className="pc-card">
          <div className="pc-inside">
            {/* Smooth floating code icons */}
            <div className="pc-code-accent p1">{"</>"}</div>
            <div className="pc-code-accent p2">{"</>"}</div>
            <div className="pc-code-accent p3">{"</>"}</div>

            <div className="pc-avatar-content">
              {/* Optimized Next.js Image to prevent lag */}
              <Image
                src={avatarUrl}
                alt="Amanda Devyana"
                width={400}
                height={540}
                sizes="(max-width: 768px) 320px, 400px"
                className="avatar object-cover w-full h-full"
              />
            </div>
            <div className="pc-shine" />
            <div className="pc-glare" />
          </div>
        </section>
      </div>
    </div>
  );
};

export default React.memo(ProfileCard);
