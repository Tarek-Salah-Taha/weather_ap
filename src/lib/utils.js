import { format, isToday, isTomorrow, parseISO } from 'date-fns';
import { WEATHER_CONDITIONS, WEATHER_THEMES, UV_LEVELS, AQI_LEVELS, DEFAULT_THEME } from './constants';

/**
 * Get weather condition info by WMO code.
 */
export function getWeatherCondition(code) {
  return WEATHER_CONDITIONS[code] || { label: 'Unknown', icon: 'Cloud', theme: 'cloudy' };
}

/**
 * Get the theme gradient object for a weather code and time of day.
 */
export function getWeatherTheme(code, isDay = true) {
  const condition = getWeatherCondition(code);
  const themeSet = WEATHER_THEMES[condition.theme] || WEATHER_THEMES.sunny;
  return isDay ? themeSet.day : themeSet.night;
}

/**
 * Convert country code to flag emoji.
 */
export function convertToFlag(countryCode) {
  if (!countryCode) return '';
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

/**
 * Format temperature with unit symbol.
 */
export function formatTemperature(temp, unit = 'celsius') {
  if (temp == null) return '--';
  const value = unit === 'fahrenheit' ? (temp * 9) / 5 + 32 : temp;
  return `${Math.round(value)}°`;
}

/**
 * Get raw numeric temperature value in selected unit.
 */
export function convertTemp(temp, unit = 'celsius') {
  if (temp == null) return 0;
  return unit === 'fahrenheit' ? (temp * 9) / 5 + 32 : temp;
}

/**
 * Format wind speed with unit label.
 */
export function formatWindSpeed(speed, unit = 'kmh') {
  if (speed == null) return '--';
  const value = unit === 'mph' ? speed * 0.621371 : speed;
  return `${Math.round(value)} ${unit === 'mph' ? 'mph' : 'km/h'}`;
}

/**
 * Format time from ISO string (e.g., "14:00" or "2 PM").
 */
export function formatTime(isoString) {
  if (!isoString) return '--';
  try {
    return format(parseISO(isoString), 'h a');
  } catch {
    return '--';
  }
}

/**
 * Format date for daily forecast.
 */
export function formatDay(dateString) {
  if (!dateString) return '--';
  try {
    const date = parseISO(dateString);
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    return format(date, 'EEE');
  } catch {
    return '--';
  }
}

/**
 * Format full date string.
 */
export function formatFullDate(dateString) {
  if (!dateString) return '';
  try {
    return format(parseISO(dateString), 'EEEE, MMMM d');
  } catch {
    return '';
  }
}

/**
 * Check if it's currently night time.
 */
export function isNightTime(sunrise, sunset, currentTime) {
  if (!sunrise || !sunset) return false;
  try {
    const now = currentTime ? new Date(currentTime) : new Date();
    const sunriseDate = new Date(sunrise);
    const sunsetDate = new Date(sunset);
    return now < sunriseDate || now > sunsetDate;
  } catch {
    return false;
  }
}

/**
 * Get UV index label and color.
 */
export function getUVInfo(index) {
  if (index == null) return { label: 'N/A', color: '#94a3b8' };
  const level = UV_LEVELS.find((l) => index <= l.max);
  return level || { label: 'Unknown', color: '#94a3b8' };
}

/**
 * Get AQI label and color.
 */
export function getAQIInfo(aqi) {
  if (aqi == null) return { label: 'N/A', color: '#94a3b8', description: 'No data available' };
  const level = AQI_LEVELS.find((l) => aqi <= l.max);
  return level || { label: 'Unknown', color: '#94a3b8', description: '' };
}

/**
 * Get wind direction label from degrees.
 */
export function getWindDirection(degrees) {
  if (degrees == null) return 'N/A';
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
}

/**
 * Format visibility in km.
 */
export function formatVisibility(meters) {
  if (meters == null) return '--';
  const km = meters / 1000;
  return km >= 10 ? `${Math.round(km)} km` : `${km.toFixed(1)} km`;
}

/**
 * Format pressure.
 */
export function formatPressure(hpa) {
  if (hpa == null) return '--';
  return `${Math.round(hpa)} hPa`;
}

/**
 * Get hour index for current time in hourly data.
 */
export function getCurrentHourIndex(hourlyTimes) {
  if (!hourlyTimes || !hourlyTimes.length) return 0;
  const now = new Date();
  const currentHour = now.getHours();
  const todayStr = format(now, 'yyyy-MM-dd');
  const idx = hourlyTimes.findIndex((t) => {
    const d = parseISO(t);
    return format(d, 'yyyy-MM-dd') === todayStr && d.getHours() === currentHour;
  });
  return idx >= 0 ? idx : 0;
}

/**
 * Compute the percentage for a temperature bar, relative to the week's min and max.
 */
export function getTempBarPosition(temp, weekMin, weekMax) {
  const range = weekMax - weekMin;
  if (range === 0) return 50;
  return ((temp - weekMin) / range) * 100;
}
