import { useState, useCallback } from 'react';
import { useWeatherStore } from '../store/weatherStore';
import { reverseGeocode } from '../services/geocodeApi';

export const useGeolocation = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { setCity } = useWeatherStore();

  const getLocation = useCallback(() => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const data = await reverseGeocode(latitude, longitude);
          if (data && data.length > 0) {
            setCity(data[0].name, latitude, longitude);
          } else {
            setCity('Unknown Location', latitude, longitude);
          }
        } catch (err) {
          setError('Failed to get location name');
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );
  }, [setCity]);

  return { getLocation, loading, error };
};
