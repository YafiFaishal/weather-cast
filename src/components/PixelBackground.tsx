import React, { useMemo, useState, useEffect } from 'react';

export const PixelBackground: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Generate random stars only on mount to prevent hydration mismatches if we used SSR
  const [stars, setStars] = useState<{ id: number; top: string; left: string; size: string; duration: string; delay: string }[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 480);
    const starCount = window.innerWidth < 480 ? 40 : 80;
    const generatedStars = Array.from({ length: starCount }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 2 + 1}px`,
      duration: `${Math.random() * 3 + 1}s`,
      delay: `${Math.random() * 2}s`
    }));
    setStars(generatedStars);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-navy overflow-hidden crt-scanlines vignette fade-in-up">
      {/* Animated Pixel Grid */}
      <div className="absolute inset-0 pixel-bg opacity-50 animate-bg-scroll"></div>
      
      {/* Star Field */}
      {stars.map(star => (
        <div key={star.id} className="star" style={{
          top: star.top, left: star.left, width: star.size, height: star.size,
          animationDuration: star.duration, animationDelay: star.delay
        }}></div>
      ))}

      {/* Floating Decorations */}
      <div className="ambient-orb orb-1"></div>
      <div className="ambient-orb orb-2"></div>
      
      {!isMobile && (
        <>
          <div className="floating-cloud cloud-1"></div>
          <div className="floating-cloud cloud-2"></div>
          <div className="floating-cloud cloud-3"></div>
        </>
      )}

      {/* Corner brackets */}
      <div className="corner-bracket bracket-tl"></div>
      <div className="corner-bracket bracket-tr"></div>
      <div className="corner-bracket bracket-bl"></div>
      <div className="corner-bracket bracket-br"></div>

      {/* Content wrapper */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {children}
      </div>
    </div>
  );
};
