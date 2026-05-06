import { useQuery } from '@tanstack/react-query';
import { fetchWeather } from '../services/weatherApi';
import { useWeatherStore } from '../store/weatherStore';

export const useWeather = () => {
  const { lat, lon, unit } = useWeatherStore();

  return useQuery({
    queryKey: ['weather', lat, lon, unit],
    queryFn: () => fetchWeather(lat!, lon!, unit),
    enabled: lat !== null && lon !== null,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};
