import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Unit = 'metric' | 'imperial';
type Theme = 'day' | 'night';

interface WeatherState {
  city: string | null;
  lat: number | null;
  lon: number | null;
  unit: Unit;
  theme: Theme;
  setCity: (city: string, lat: number, lon: number) => void;
  setUnit: (unit: Unit) => void;
  setTheme: (theme: Theme) => void;
}

export const useWeatherStore = create<WeatherState>()(
  persist(
    (set) => ({
      city: null,
      lat: null,
      lon: null,
      unit: 'metric',
      theme: 'night',
      setCity: (city, lat, lon) => set({ city, lat, lon }),
      setUnit: (unit) => set({ unit }),
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'pixel-weather-storage',
    }
  )
);
