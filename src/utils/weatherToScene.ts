export type SceneKey = 'sunny' | 'cloudy' | 'rainy' | 'storm' | 'foggy' | 'windy' | 'hot' | 'cold' | 'fallback';

export function getSceneKey(weatherId: number, temp: number): SceneKey {
  if (temp >= 38) return 'hot';
  if (temp <= 10) return 'cold';
  if (weatherId >= 200 && weatherId < 300) return 'storm';
  if (weatherId >= 300 && weatherId < 600) return 'rainy';
  if (weatherId >= 600 && weatherId < 700) return 'cold';
  if (weatherId >= 700 && weatherId < 800) return 'foggy';
  if (weatherId === 800) return 'sunny';
  if (weatherId === 801 || weatherId === 802) return 'cloudy';
  if (weatherId >= 803) return 'cloudy';
  return 'fallback';
}

export function getSceneBgUrl(key: SceneKey): string {
  return `/scenes/bg-${key}.jpg`;
}

export const SCENE_OVERLAY: Record<SceneKey, string> = {
  sunny:    'rgba(0,0,0,0)',
  cloudy:   'rgba(30,50,80,0.10)',
  rainy:    'rgba(15,25,60,0.28)',
  storm:    'rgba(5,10,30,0.45)',
  foggy:    'rgba(160,170,180,0.20)',
  windy:    'rgba(0,0,0,0.05)',
  hot:      'rgba(80,20,0,0.10)',
  cold:     'rgba(180,210,240,0.10)',
  fallback: 'rgba(0,0,0,0.05)',
};

export const GLASS_STYLE: Record<SceneKey, {bg: string, border: string, text: string}> = {
  sunny:   {bg:'rgba(255,255,255,0.25)',border:'rgba(255,255,255,0.40)',text:'#1a2a3a'},
  cloudy:  {bg:'rgba(255,255,255,0.25)',border:'rgba(255,255,255,0.38)',text:'#1a2a3a'},
  rainy:   {bg:'rgba(20,40,80,0.35)',  border:'rgba(120,160,220,0.30)',text:'#e8f0ff'},
  storm:   {bg:'rgba(10,15,40,0.50)',  border:'rgba(100,120,200,0.25)',text:'#dde8ff'},
  foggy:   {bg:'rgba(200,210,220,0.30)',border:'rgba(255,255,255,0.35)',text:'#2a3040'},
  windy:   {bg:'rgba(255,255,255,0.25)',border:'rgba(255,255,255,0.40)',text:'#1a2a3a'},
  hot:     {bg:'rgba(255,255,255,0.25)',border:'rgba(255,220,100,0.35)',text:'#2a1500'},
  cold:    {bg:'rgba(220,235,255,0.25)',border:'rgba(180,210,255,0.40)',text:'#0a1a2e'},
  fallback:{bg:'rgba(255,255,255,0.25)',border:'rgba(255,255,255,0.35)',text:'#1a2a3a'},
};

export function getWeatherDescription(scene: SceneKey): string {
  const descriptions: Record<SceneKey, string> = {
    sunny:    "Perfect day out! Go touch some grass.",
    cloudy:   "Nice chill vibes. Good book weather.",
    rainy:    "Don't forget your umbrella. The cat disagrees.",
    storm:    "Stay inside. Seriously. The cat is already gone.",
    foggy:    "Mask up. You can barely see 10 meters ahead.",
    windy:    "Hold onto your hat. And your cat.",
    hot:      "It's cooked outside. Stay hydrated.",
    cold:     "Bundle up. Even the cat needs a hat.",
    fallback: "Weather data loading...",
  };
  return descriptions[scene];
}
