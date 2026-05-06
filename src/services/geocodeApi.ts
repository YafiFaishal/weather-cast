import axios from 'axios';
import { GeocodingData } from '../types/weather.types';

const API_KEY = import.meta.env.VITE_OWM_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/geo/1.0';

export const searchCities = async (query: string): Promise<GeocodingData[]> => {
  if (!query) return [];
  const response = await axios.get(`${BASE_URL}/direct`, {
    params: {
      q: query,
      limit: 5,
      appid: API_KEY,
    },
  });
  return response.data;
};

export const reverseGeocode = async (lat: number, lon: number): Promise<GeocodingData[]> => {
  const response = await axios.get(`${BASE_URL}/reverse`, {
    params: {
      lat,
      lon,
      limit: 1,
      appid: API_KEY,
    },
  });
  return response.data;
};
