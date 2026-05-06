import React, { useState, useEffect } from 'react';
import { searchCities } from '../services/geocodeApi';
import { useWeatherStore } from '../store/weatherStore';
import { GeocodingData } from '../types/weather.types';
import { useGeolocation } from '../hooks/useGeolocation';

export const SearchBar: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeocodingData[]>([]);
  const { setCity } = useWeatherStore();
  const { getLocation, loading } = useGeolocation();

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (query.length > 2) {
        try {
          const data = await searchCities(query);
          setResults(data);
        } catch (e) {
          console.error(e);
        }
      } else {
        setResults([]);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  const handleSelect = (city: GeocodingData) => {
    setCity(city.name, city.lat, city.lon);
    setQuery('');
    setResults([]);
  };

  return (
    <div className="relative w-full z-50 mb-8">
      <div className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="SEARCH CITY..."
          className="w-full search-input-mod text-white p-4 font-pixel text-sm md:text-base uppercase transition-all"
        />
        <button 
          onClick={getLocation}
          disabled={loading}
          className="p-4 font-pixel flex-shrink-0 gps-btn-mod transition-all"
          title="Use my location"
        >
          {loading ? '...' : 'GPS'}
        </button>
      </div>

      {results.length > 0 && (
        <div className="absolute top-full left-0 w-full mt-2 bg-navy pixel-border max-h-60 overflow-y-auto">
          {results.map((result, idx) => (
            <div
              key={`${result.lat}-${result.lon}-${idx}`}
              onClick={() => handleSelect(result)}
              className="p-4 hover:bg-pixel-green hover:text-navy cursor-pointer font-pixel text-xs md:text-sm transition-colors uppercase border-b-2 border-transparent hover:border-navy"
            >
              {result.name}{result.state ? `, ${result.state}` : ''}, {result.country}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
