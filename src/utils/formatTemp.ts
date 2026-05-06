export const formatTemp = (temp: number): string => {
  return `${Math.round(temp)}°`;
};

export const formatTime = (timestamp: number, timezoneOffset: number = 0): string => {
  const date = new Date((timestamp + timezoneOffset) * 1000);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};
