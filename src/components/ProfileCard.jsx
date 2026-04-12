"use client";
import React, { useRef, useMemo } from 'react';
import Image from 'next/image';
import './ProfileCard.css';

const ProfileCard = ({
    avatarUrl = '/images/image-26-03-05_01-28-36-673.webp',
    className = ''
}) => {
    const cardRef = useRef(null);
    const wrapRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!cardRef.current || !wrapRef.current) return;
        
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
        if (!cardRef.current || !wrapRef.current) return;
        cardRef.current.style.setProperty('--rotate-x', `0deg`);
        cardRef.current.style.setProperty('--rotate-y', `0deg`);
    };

    return (
        <div 
            ref={wrapRef}
            className={`pc-card-wrapper ${className}`.trim()}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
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
                                className="avatar"
                                src={avatarUrl}
                                alt="Amanda Devyana"
                                width={400}
                                height={540}
                                priority
                                className="object-cover w-full h-full"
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
