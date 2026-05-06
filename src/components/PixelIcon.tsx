import React from 'react';
import { PixelWeatherType } from '../utils/weatherCodeToPixel';

interface PixelIconProps {
  type: PixelWeatherType;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const PixelIcon: React.FC<PixelIconProps> = ({ type, size = 'md', className = '' }) => {
  const scaleClass = size === 'sm' ? 'scale-[0.5625]' : size === 'lg' ? 'scale-[1.25]' : 'scale-100';

  return (
    <div className={`relative flex items-center justify-center w-16 h-16 ${scaleClass} ${className} origin-center`}>
      {type === 'sunny' && (
        <div className="w-4 h-4 bg-cyber-yellow animate-spin-slow" style={{
          boxShadow: '0 -12px 0 0 #ffe000, 0 12px 0 0 #ffe000, -12px 0 0 0 #ffe000, 12px 0 0 0 #ffe000, -8px -8px 0 0 #ffe000, 8px -8px 0 0 #ffe000, -8px 8px 0 0 #ffe000, 8px 8px 0 0 #ffe000'
        }} />
      )}
      
      {type === 'cloudy' && (
        <div className="w-4 h-4 bg-white animate-drift" style={{
          boxShadow: '-8px 0 0 0 #fff, 8px 0 0 0 #fff, -4px -4px 0 0 #fff, 4px -4px 0 0 #fff, 0 -8px 0 0 #fff, -12px 4px 0 0 #fff, -8px 4px 0 0 #fff, 0 4px 0 0 #fff, 8px 4px 0 0 #fff, 12px 4px 0 0 #fff'
        }} />
      )}
      
      {type === 'rainy' && (
        <div className="relative flex flex-col items-center">
          <div className="w-4 h-4 bg-gray-300" style={{
            boxShadow: '-8px 0 0 0 #d1d5db, 8px 0 0 0 #d1d5db, -4px -4px 0 0 #d1d5db, 4px -4px 0 0 #d1d5db, 0 -8px 0 0 #d1d5db, -12px 4px 0 0 #d1d5db, 12px 4px 0 0 #d1d5db'
          }} />
          <div className="absolute top-8 -left-2 w-1 h-2 bg-sky-blue animate-raindrop" style={{ animationDelay: '0s' }} />
          <div className="absolute top-8 left-1 w-1 h-2 bg-sky-blue animate-raindrop" style={{ animationDelay: '0.3s' }} />
          <div className="absolute top-8 left-4 w-1 h-2 bg-sky-blue animate-raindrop" style={{ animationDelay: '0.6s' }} />
        </div>
      )}
      
      {type === 'snowy' && (
        <div className="relative flex flex-col items-center">
          <div className="w-4 h-4 bg-white" style={{
            boxShadow: '-8px 0 0 0 #fff, 8px 0 0 0 #fff, -4px -4px 0 0 #fff, 4px -4px 0 0 #fff, 0 -8px 0 0 #fff, -12px 4px 0 0 #fff, 12px 4px 0 0 #fff'
          }} />
          <div className="absolute top-8 -left-2 w-1 h-1 bg-white animate-snow-wobble" style={{ animationDelay: '0s' }} />
          <div className="absolute top-10 left-1 w-1 h-1 bg-white animate-snow-wobble" style={{ animationDelay: '0.5s' }} />
          <div className="absolute top-6 left-4 w-1 h-1 bg-white animate-snow-wobble" style={{ animationDelay: '1s' }} />
        </div>
      )}
      
      {type === 'thunderstorm' && (
        <div className="relative flex flex-col items-center">
          <div className="w-4 h-4 bg-gray-500" style={{
            boxShadow: '-8px 0 0 0 #6b7280, 8px 0 0 0 #6b7280, -4px -4px 0 0 #6b7280, 4px -4px 0 0 #6b7280, 0 -8px 0 0 #6b7280, -12px 4px 0 0 #6b7280, 12px 4px 0 0 #6b7280'
          }} />
          <div className="absolute top-6 left-0 w-2 h-2 bg-cyber-yellow animate-flicker" style={{
            boxShadow: '-4px 4px 0 0 #ffe000, 0 8px 0 0 #ffe000, -4px 12px 0 0 #ffe000'
          }} />
        </div>
      )}
      
      {type === 'night-clear' && (
        <div className="relative">
          <div className="w-6 h-6 rounded-full bg-transparent" style={{
            boxShadow: 'inset -6px -2px 0 0 #ffe000'
          }} />
          <div className="absolute top-0 -right-4 w-1 h-1 bg-white animate-flicker" />
          <div className="absolute bottom-2 -left-4 w-1 h-1 bg-white animate-flicker" style={{ animationDelay: '0.5s' }} />
        </div>
      )}
    </div>
  );
};
