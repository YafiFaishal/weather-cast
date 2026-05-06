import React, { useEffect, useState, useMemo } from 'react';
import { SceneKey, getSceneBgUrl, SCENE_OVERLAY } from '../utils/weatherToScene';

interface Props {
  sceneKey: SceneKey;
  children: React.ReactNode;
}

export function SceneBackground({ sceneKey, children }: Props) {
  const [current, setCurrent] = useState<SceneKey>(sceneKey);
  const [next, setNext] = useState<SceneKey | null>(null);
  const [fading, setFading] = useState(false);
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

  useEffect(() => {
    const url = getSceneBgUrl(sceneKey);
    console.log(`[SceneBackground] Requesting transition to: ${sceneKey}, URL: ${url}`);
    
    if (sceneKey === current) return;
    
    const img = new Image();
    img.src = url;
    
    img.onload = () => {
      setNext(sceneKey);
      // Brief delay to allow the new div to render with opacity 0 before fading in
      setTimeout(() => {
        setFading(true);
        setTimeout(() => {
          setCurrent(sceneKey);
          setNext(null);
          setFading(false);
        }, 700);
      }, 50);
    };
    
    img.onerror = () => {
      console.error(`[SceneBackground] Failed to load image: ${url}`);
      setCurrent('fallback');
      setNext(null);
      setFading(false);
    };
  }, [sceneKey, current]);

  const activeOverlayKey = next ?? current;

  return (
    <div className="relative min-h-screen w-full bg-navy overflow-hidden crt-scanlines vignette fade-in-up">
      {/* Base Background Image Layer */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ 
          backgroundImage: `url("${getSceneBgUrl(current)}")`,
          imageRendering: 'pixelated'
        }}
      />

      {/* Fading Next Background Image Layer */}
      {next && (
        <div 
          className={`absolute inset-0 bg-cover bg-center z-0 transition-opacity duration-700 ease-in-out ${fading ? 'opacity-100' : 'opacity-0'}`}
          style={{ 
            backgroundImage: `url("${getSceneBgUrl(next)}")`,
            imageRendering: 'pixelated'
          }}
        />
      )}

      {/* Color Overlay Layer */}
      <div 
        className="absolute inset-0 transition-colors duration-700 ease-in-out z-0"
        style={{ backgroundColor: SCENE_OVERLAY[activeOverlayKey] || SCENE_OVERLAY['fallback'] }}
      />

      {/* Animated Pixel Grid */}
      <div className="absolute inset-0 pixel-bg opacity-50 animate-bg-scroll mix-blend-overlay"></div>
      
      {/* Star Field (hidden during daytime scenes, maybe, but we'll keep it simple) */}
      <div className="absolute inset-0 opacity-40">
        {stars.map(star => (
          <div key={star.id} className="star" style={{
            top: star.top, left: star.left, width: star.size, height: star.size,
            animationDuration: star.duration, animationDelay: star.delay
          }}></div>
        ))}
      </div>

      {/* Floating Decorations */}
      <div className="ambient-orb orb-1 mix-blend-screen"></div>
      <div className="ambient-orb orb-2 mix-blend-screen"></div>
      
      {!isMobile && (
        <>
          <div className="floating-cloud cloud-1 mix-blend-overlay"></div>
          <div className="floating-cloud cloud-2 mix-blend-overlay"></div>
          <div className="floating-cloud cloud-3 mix-blend-overlay"></div>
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
}
