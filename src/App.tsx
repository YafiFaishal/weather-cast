import React from 'react';
import { PixelBackground } from './components/PixelBackground';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { ForecastRow } from './components/ForecastRow';
import { useWeatherStore } from './store/weatherStore';
import { useForecast } from './hooks/useForecast';
import { useWeather } from './hooks/useWeather';
import { getSceneKey, GLASS_STYLE, getWeatherDescription } from './utils/weatherToScene';
import { SceneBackground } from './components/SceneBackground';

function App() {
  const { lat, lon, unit, setUnit } = useWeatherStore();
  const { data: forecastData } = useForecast();
  const { data: weatherData } = useWeather();

  // If no city is selected, show a landing state
  const isLanding = lat === null || lon === null;

  // Compute scene
  const sceneKey = weatherData ? getSceneKey(weatherData.weather[0].id, weatherData.main.temp) : 'fallback';
  const glass = GLASS_STYLE[sceneKey];

  return (
    <SceneBackground sceneKey={sceneKey}>
      <header className="sticky top-0 z-50 py-4 flex flex-col md:flex-row justify-between items-center gap-4 w-full px-4 md:px-8 shadow-md" style={{ background: 'rgba(10,20,50,0.50)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="flex items-center gap-4 flex-shrink-0">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="cloud-float">
            <rect x="12" y="8" width="8" height="8" fill="#FFD700" />
            <rect x="8" y="10" width="4" height="4" fill="#FFD700" />
            <rect x="20" y="10" width="4" height="4" fill="#FFD700" />
            <rect x="10" y="6" width="4" height="2" fill="#FFD700" />
            <rect x="18" y="6" width="4" height="2" fill="#FFD700" />
            <rect x="14" y="4" width="4" height="4" fill="#FFD700" />
            {/* Cloud */}
            <rect x="8" y="18" width="16" height="8" fill="#FFFFFF" />
            <rect x="6" y="20" width="2" height="4" fill="#FFFFFF" />
            <rect x="24" y="20" width="2" height="4" fill="#FFFFFF" />
            <rect x="10" y="16" width="12" height="2" fill="#FFFFFF" />
            <rect x="12" y="14" width="6" height="2" fill="#FFFFFF" />
          </svg>
          <h1 className="text-2xl md:text-3xl text-white font-pixel tracking-tighter glitch-logo">
            ☁ PIXELCAST
          </h1>
        </div>
        
        {!isLanding && (
          <div className="w-full md:max-w-[300px]">
            <SearchBar />
          </div>
        )}
        
        <div 
          className="flex"
          style={{ 
            background: 'rgba(255,255,255,0.10)', 
            border: '1px solid rgba(255,255,255,0.25)', 
            borderRadius: '8px', 
            padding: '3px' 
          }}
        >
          <button 
            className="px-4 py-2 font-pixel text-sm transition-all"
            style={unit === 'metric' 
              ? { background: 'rgba(255,255,255,0.20)', color: 'white', border: '1px solid rgba(255,255,255,0.40)', borderRadius: '6px' } 
              : { background: 'transparent', color: 'rgba(255,255,255,0.50)', border: '1px solid transparent' }
            }
            onClick={() => setUnit('metric')}
          >
            °C
          </button>
          <button 
            className="px-4 py-2 font-pixel text-sm transition-all"
            style={unit === 'imperial' 
              ? { background: 'rgba(255,255,255,0.20)', color: 'white', border: '1px solid rgba(255,255,255,0.40)', borderRadius: '6px' } 
              : { background: 'transparent', color: 'rgba(255,255,255,0.50)', border: '1px solid transparent' }
            }
            onClick={() => setUnit('imperial')}
          >
            °F
          </button>
        </div>
      </header>

      <div className="container mx-auto px-4 pb-8 max-w-5xl min-h-screen flex flex-col pt-8">

        <main className={`flex-1 flex flex-col ${isLanding ? 'justify-center' : ''}`}>
          {isLanding && (
            <div className="text-center mb-12 animate-fade-in relative z-10 flex flex-col items-center">
              <h2 className="text-2xl md:text-5xl font-pixel mb-6 md:mb-8 leading-relaxed md:leading-loose drop-shadow-[0_4px_0_rgba(0,0,0,0.8)] inline-block shimmer-text typewriter">
                RETRO WEATHER<br/>AT YOUR FINGERTIPS
              </h2>
              <div className="mt-4 mb-8">
                <p className="text-gray-300 font-silkscreen text-xl md:text-2xl bg-dark-overlay inline-block p-4 pixel-border sub-tagline">
                  INSERT COIN TO CHECK THE WEATHER
                </p>
              </div>
              <div className="w-full max-w-lg mx-auto">
                <SearchBar />
              </div>
            </div>
          )}

          {!isLanding && (
            <div className="flex flex-col md:flex-row items-start gap-4 w-full max-w-[960px] mx-auto px-2 md:px-4">
              <div className="flex-[0_0_320px] min-w-[280px] w-full">
                <WeatherCard />
              </div>
              
              <div className="flex-1 min-w-0 flex flex-col gap-6 overflow-hidden w-full">
                {weatherData && (
                  <div className="glass-card p-6 md:p-8" style={{ background: glass.bg, borderColor: glass.border }}>
                    <h3 className="text-xl md:text-2xl font-pixel text-sky-blue mb-4 uppercase drop-shadow-[0_2px_0_rgba(0,0,0,0.8)]">
                      TODAY
                    </h3>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-pixel text-xl text-white">
                        {Math.round(weatherData.main.temp_max)}° / {Math.round(weatherData.main.temp_min)}°
                      </span>
                      <span className="font-silkscreen text-white">{weatherData.weather[0].main}</span>
                    </div>
                    <div className="font-silkscreen text-gray-300 text-sm mb-4">
                      Feels like: {Math.round(weatherData.main.feels_like)}°
                    </div>
                    <div className="p-4 text-sm md:text-base font-silkscreen mb-4 text-white" style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '8px' }}>
                      {getWeatherDescription(sceneKey)}
                    </div>
                    <button className="w-full py-3 bg-cyber-yellow text-navy font-pixel hover:bg-white transition-colors" style={{ border: '2px solid #1a2a3a' }}>
                      SEE MORE →
                    </button>
                  </div>
                )}

                <div className="glass-card p-6 md:p-8" style={{ background: glass.bg, borderColor: glass.border }}>
                  <h3 className="text-xl md:text-2xl font-pixel text-sky-blue border-b-2 border-dashed border-sky-blue/30 pb-4 uppercase drop-shadow-[0_2px_0_rgba(0,0,0,0.8)] mb-4">
                    5-Day Forecast
                  </h3>
                  {forecastData ? (
                    <ForecastRow data={forecastData} />
                  ) : (
                    <div className="text-center p-8 text-gray-400 font-pixel text-sm">
                      LOADING FORECAST...
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
        
        <footer className="mt-16 py-6 text-center font-pixel text-xs text-white flex items-center justify-center gap-2" style={{ opacity: 0.4 }}>
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
          <p>© {new Date().getFullYear()} PIXELCAST WEATHER • POWERED BY OPENWEATHERMAP</p>
        </footer>
      </div>
    </SceneBackground>
  );
}

export default App;
