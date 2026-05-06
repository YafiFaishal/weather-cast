import { useQuery } from '@tanstack/react-query';
import { fetchForecast } from '../services/weatherApi';
import { useWeatherStore } from '../store/weatherStore';

export const useForecast = () => {
  const { lat, lon, unit } = useWeatherStore();

  return useQuery({
    queryKey: ['forecast', lat, lon, unit],
    queryFn: () => fetchForecast(lat!, lon!, unit),
    enabled: lat !== null && lon !== null,
    staleTime: 10 * 60 * 1000,
  });
};
