"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from 'next/image';
import './ProfileCard.css';

const ProfileCard = ({
    avatarUrl = '/images/amanda.png',
    className = ''
}) => {
    const cardRef = useRef(null);
    const wrapRef = useRef(null);
    const [enableTilt, setEnableTilt] = useState(false);

    useEffect(() => {
        const media = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)");
        const syncTiltMode = () => setEnableTilt(media.matches);

        syncTiltMode();

        if (media.addEventListener) {
            media.addEventListener("change", syncTiltMode);
            return () => media.removeEventListener("change", syncTiltMode);
        }

        media.addListener(syncTiltMode);
        return () => media.removeListener(syncTiltMode);
    }, []);

    const handleMouseMove = (e) => {
        if (!enableTilt || !cardRef.current || !wrapRef.current) return;
        
        const rect = wrapRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        // Dynamic angles (limited range for smoothness)
        const rotateX = ((y - centerY) / centerY) * -15; // Max 15deg
        const rotateY = ((x - centerX) / centerX) * 15; // Max 15deg
        
        // Pointer positions for glow/shine
        const px = (x / rect.width) * 100;
        const py = (y / rect.height) * 100;

        // Apply styles directly to DOM (Fastest way, avoiding Re-renders)
        cardRef.current.style.setProperty('--rotate-x', `${rotateX}deg`);
        cardRef.current.style.setProperty('--rotate-y', `${rotateY}deg`);
        wrapRef.current.style.setProperty('--pointer-x', `${px}%`);
        wrapRef.current.style.setProperty('--pointer-y', `${py}%`);
    };

    const handleMouseLeave = () => {
        if (!enableTilt || !cardRef.current || !wrapRef.current) return;
        cardRef.current.style.setProperty('--rotate-x', `0deg`);
        cardRef.current.style.setProperty('--rotate-y', `0deg`);
    };

    return (
        <div 
            ref={wrapRef}
            className={`pc-card-wrapper ${className}`.trim()}
            onMouseMove={enableTilt ? handleMouseMove : undefined}
            onMouseLeave={enableTilt ? handleMouseLeave : undefined}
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
                            {/* Optimized Next.js Image to prevent Lag */}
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
