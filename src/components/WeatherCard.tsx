import React from 'react';
import { useWeather } from '../hooks/useWeather';
import { PixelIcon } from './PixelIcon';
import { weatherCodeToPixel } from '../utils/weatherCodeToPixel';
import { formatTemp, formatTime } from '../utils/formatTemp';
import { StatBadge } from './StatBadge';
import { useWeatherStore } from '../store/weatherStore';
import { getSceneKey, GLASS_STYLE } from '../utils/weatherToScene';

export const WeatherCard: React.FC = () => {
  const { data, isLoading, error } = useWeather();
  const { city, unit } = useWeatherStore();

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-dark-overlay pixel-border scanline w-full text-center relative overflow-hidden min-h-[300px]">
        <div className="w-full flex justify-between items-start mb-8 animate-pulse">
          <div className="w-1/2 h-8 bg-gray-700"></div>
          <div className="w-16 h-16 bg-gray-700"></div>
        </div>
        <div className="w-3/4 h-16 bg-gray-700 mb-8 animate-pulse"></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 w-full animate-pulse">
          <div className="h-12 bg-gray-700"></div>
          <div className="h-12 bg-gray-700"></div>
          <div className="h-12 bg-gray-700"></div>
          <div className="h-12 bg-gray-700"></div>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-dark-overlay pixel-border scanline w-full text-coral-red text-center min-h-[300px]">
        <div className="font-pixel text-lg md:text-xl leading-loose">
          CITY NOT FOUND ✗<br/><br/>
          INSERT COIN TO CONTINUE<br/>
          (OR SEARCH A CITY)
        </div>
      </div>
    );
  }

  const tempC = unit === 'metric' ? data.main.temp : (data.main.temp - 32) * 5/9;
  const sceneKey = getSceneKey(data.weather[0].id, tempC);
  const glass = GLASS_STYLE[sceneKey];

  return (
    <div className="relative flex flex-col w-full p-6 md:p-8 glass-card text-white"
         style={{ background: glass.bg, borderColor: glass.border }}>
      <div className="flex justify-between items-start mb-8 relative z-10">
        <div className="flex-1 pr-4">
          <h1 className="text-xl md:text-2xl font-pixel uppercase mb-3 break-words" style={{ color: '#FFD700' }} title={city || data.name}>
            {city || data.name}
          </h1>
          <p className="text-xs md:text-sm font-silkscreen text-gray-300">
            {new Date(data.dt * 1000).toLocaleDateString()} • {formatTime(data.dt, data.timezone)}
          </p>
        </div>
        <div className="flex-shrink-0 relative w-20 h-20">
          <PixelIcon type={weatherCodeToPixel(data.weather[0].icon)} size="lg" className="absolute -top-2 -right-2" />
        </div>
      </div>

      <div className="flex flex-col items-center mb-10 py-6 relative z-10">
        <div className="text-6xl md:text-7xl font-pixel text-white drop-shadow-[0_4px_0_rgba(0,0,0,1)]">
          {formatTemp(data.main.temp)}
        </div>
        <div className="mt-6 text-sm md:text-base font-pixel uppercase tracking-widest text-center" style={{ color: glass.text }}>
          {data.weather[0].description}
        </div>
      </div>

      <div className="flex flex-row flex-wrap justify-between gap-2 relative z-10 w-full overflow-visible">
        <StatBadge label="WIND" value={`${Math.round(data.wind.speed)}m/s`} sceneKey={sceneKey} />
        <StatBadge label="HUM" value={`${data.main.humidity}%`} sceneKey={sceneKey} />
        <StatBadge label="VIS" value={`${(data.visibility / 1000).toFixed(1)}k`} sceneKey={sceneKey} />
      </div>
    </div>
  );
};
