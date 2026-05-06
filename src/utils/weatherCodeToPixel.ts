// Maps OWM icon codes to our internal pixel types
export type PixelWeatherType = 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'thunderstorm' | 'night-clear';

export const weatherCodeToPixel = (iconCode: string): PixelWeatherType => {
  // OWM codes: 01d (clear day), 01n (clear night), 02d/n (few clouds), 03d/n (scattered clouds),
  // 04d/n (broken clouds), 09d/n (shower rain), 10d/n (rain), 11d/n (thunderstorm), 
  // 13d/n (snow), 50d/n (mist)
  
  if (iconCode === '01d') return 'sunny';
  if (iconCode === '01n') return 'night-clear';
  if (iconCode.startsWith('02') || iconCode.startsWith('03') || iconCode.startsWith('04') || iconCode.startsWith('50')) {
    return 'cloudy';
  }
  if (iconCode.startsWith('09') || iconCode.startsWith('10')) return 'rainy';
  if (iconCode.startsWith('11')) return 'thunderstorm';
  if (iconCode.startsWith('13')) return 'snowy';
  
  return 'sunny'; // fallback
};
