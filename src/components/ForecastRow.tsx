import React from 'react';
import { ForecastData } from '../types/weather.types';
import { PixelIcon } from './PixelIcon';
import { weatherCodeToPixel } from '../utils/weatherCodeToPixel';
import { formatTemp } from '../utils/formatTemp';

interface ForecastRowProps {
  data: ForecastData;
}

export const ForecastRow: React.FC<ForecastRowProps> = ({ data }) => {
  // Extract one forecast per day (e.g., at 12:00:00)
  const dailyForecasts = data.list.filter(item => item.dt_txt.includes('12:00:00')).slice(0, 5);

  return (
    <div className="flex gap-4 overflow-x-auto pb-4 pt-2 hide-scrollbar max-w-full w-full" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      <div className="flex min-w-max gap-4 w-full">
      {dailyForecasts.map((forecast, i) => {
        const date = new Date(forecast.dt * 1000);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        
        return (
          <div key={i} className="flex-shrink-0 flex flex-col items-center justify-center p-3 rounded-xl min-w-[72px] max-w-[80px]"
               style={{ 
                 background: i === 0 ? 'rgba(255,215,0,0.20)' : 'rgba(255,255,255,0.10)',
                 border: i === 0 ? '1px solid #FFD700' : '1px solid rgba(255,255,255,0.2)'
               }}>
            <span className="text-xs text-cyber-yellow font-pixel mb-3 uppercase">{dayName}</span>
            <div className="h-12 flex items-center justify-center mb-3">
              <PixelIcon type={weatherCodeToPixel(forecast.weather[0].icon)} size="sm" />
            </div>
            <div className="flex gap-1 text-[10px] md:text-xs font-tech-mono whitespace-nowrap">
              <span className="text-white">{formatTemp(forecast.main.temp_max)}</span>
              <span className="text-gray-400">/ {formatTemp(forecast.main.temp_min)}</span>
            </div>
          </div>
        );
      })}
      </div>
    </div>
  );
};
