import axios from 'axios';
import { WeatherData, ForecastData } from '../types/weather.types';

const API_KEY = import.meta.env.VITE_OWM_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const fetchWeather = async (lat: number, lon: number, unit: string): Promise<WeatherData> => {
  const response = await axios.get(`${BASE_URL}/weather`, {
    params: {
      lat,
      lon,
      units: unit,
      appid: API_KEY,
    },
  });
  return response.data;
};

export const fetchForecast = async (lat: number, lon: number, unit: string): Promise<ForecastData> => {
  const response = await axios.get(`${BASE_URL}/forecast`, {
    params: {
      lat,
      lon,
      units: unit,
      appid: API_KEY,
    },
  });
  return response.data;
};
