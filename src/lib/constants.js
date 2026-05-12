// ── API Endpoints ──
const GEO_BASE = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_BASE = 'https://api.open-meteo.com/v1/forecast';
const AIR_QUALITY_BASE = 'https://air-quality-api.open-meteo.com/v1/air-quality';

// ── Weather Code Mapping ──
export const WEATHER_CONDITIONS = {
  0: { label: 'Clear Sky', icon: 'Sun', theme: 'sunny' },
  1: { label: 'Mainly Clear', icon: 'Sun', theme: 'sunny' },
  2: { label: 'Partly Cloudy', icon: 'CloudSun', theme: 'partly-cloudy' },
  3: { label: 'Overcast', icon: 'Cloud', theme: 'cloudy' },
  45: { label: 'Foggy', icon: 'CloudFog', theme: 'foggy' },
  48: { label: 'Rime Fog', icon: 'CloudFog', theme: 'foggy' },
  51: { label: 'Light Drizzle', icon: 'CloudDrizzle', theme: 'rainy' },
  53: { label: 'Moderate Drizzle', icon: 'CloudDrizzle', theme: 'rainy' },
  55: { label: 'Dense Drizzle', icon: 'CloudDrizzle', theme: 'rainy' },
  56: { label: 'Freezing Drizzle', icon: 'CloudDrizzle', theme: 'rainy' },
  57: { label: 'Heavy Freezing Drizzle', icon: 'CloudDrizzle', theme: 'rainy' },
  61: { label: 'Slight Rain', icon: 'CloudRain', theme: 'rainy' },
  63: { label: 'Moderate Rain', icon: 'CloudRain', theme: 'rainy' },
  65: { label: 'Heavy Rain', icon: 'CloudRain', theme: 'rainy' },
  66: { label: 'Freezing Rain', icon: 'CloudRain', theme: 'rainy' },
  67: { label: 'Heavy Freezing Rain', icon: 'CloudRain', theme: 'rainy' },
  71: { label: 'Slight Snow', icon: 'CloudSnow', theme: 'snowy' },
  73: { label: 'Moderate Snow', icon: 'CloudSnow', theme: 'snowy' },
  75: { label: 'Heavy Snow', icon: 'CloudSnow', theme: 'snowy' },
  77: { label: 'Snow Grains', icon: 'Snowflake', theme: 'snowy' },
  80: { label: 'Slight Showers', icon: 'CloudRain', theme: 'rainy' },
  81: { label: 'Moderate Showers', icon: 'CloudRain', theme: 'rainy' },
  82: { label: 'Violent Showers', icon: 'CloudRain', theme: 'rainy' },
  85: { label: 'Slight Snow Showers', icon: 'CloudSnow', theme: 'snowy' },
  86: { label: 'Heavy Snow Showers', icon: 'CloudSnow', theme: 'snowy' },
  95: { label: 'Thunderstorm', icon: 'CloudLightning', theme: 'stormy' },
  96: { label: 'Thunderstorm with Hail', icon: 'CloudLightning', theme: 'stormy' },
  99: { label: 'Severe Thunderstorm', icon: 'CloudLightning', theme: 'stormy' },
};

// ── Theme Gradients ──
export const WEATHER_THEMES = {
  sunny: {
    day: {
      gradient: 'from-amber-300 via-orange-300 to-yellow-200',
      bg: 'linear-gradient(135deg, #fbbf24 0%, #fb923c 40%, #fde68a 100%)',
      accent: '#f59e0b',
    },
    night: {
      gradient: 'from-indigo-900 via-blue-900 to-slate-900',
      bg: 'linear-gradient(135deg, #312e81 0%, #1e3a5f 40%, #0f172a 100%)',
      accent: '#818cf8',
    },
  },
  'partly-cloudy': {
    day: {
      gradient: 'from-sky-300 via-blue-300 to-indigo-200',
      bg: 'linear-gradient(135deg, #7dd3fc 0%, #93c5fd 40%, #c7d2fe 100%)',
      accent: '#3b82f6',
    },
    night: {
      gradient: 'from-slate-800 via-indigo-900 to-slate-900',
      bg: 'linear-gradient(135deg, #1e293b 0%, #312e81 40%, #0f172a 100%)',
      accent: '#818cf8',
    },
  },
  cloudy: {
    day: {
      gradient: 'from-slate-300 via-gray-300 to-blue-200',
      bg: 'linear-gradient(135deg, #cbd5e1 0%, #d1d5db 40%, #bfdbfe 100%)',
      accent: '#64748b',
    },
    night: {
      gradient: 'from-slate-800 via-gray-800 to-slate-900',
      bg: 'linear-gradient(135deg, #1e293b 0%, #1f2937 40%, #0f172a 100%)',
      accent: '#94a3b8',
    },
  },
  foggy: {
    day: {
      gradient: 'from-gray-300 via-slate-300 to-gray-200',
      bg: 'linear-gradient(135deg, #d1d5db 0%, #cbd5e1 40%, #e5e7eb 100%)',
      accent: '#9ca3af',
    },
    night: {
      gradient: 'from-gray-800 via-slate-800 to-gray-900',
      bg: 'linear-gradient(135deg, #1f2937 0%, #1e293b 40%, #111827 100%)',
      accent: '#6b7280',
    },
  },
  rainy: {
    day: {
      gradient: 'from-indigo-400 via-blue-400 to-slate-400',
      bg: 'linear-gradient(135deg, #818cf8 0%, #60a5fa 40%, #94a3b8 100%)',
      accent: '#6366f1',
    },
    night: {
      gradient: 'from-indigo-950 via-blue-950 to-slate-950',
      bg: 'linear-gradient(135deg, #1e1b4b 0%, #172554 40%, #020617 100%)',
      accent: '#a78bfa',
    },
  },
  snowy: {
    day: {
      gradient: 'from-blue-100 via-slate-200 to-white',
      bg: 'linear-gradient(135deg, #dbeafe 0%, #e2e8f0 40%, #f8fafc 100%)',
      accent: '#3b82f6',
    },
    night: {
      gradient: 'from-slate-700 via-blue-900 to-slate-800',
      bg: 'linear-gradient(135deg, #334155 0%, #1e3a5f 40%, #1e293b 100%)',
      accent: '#93c5fd',
    },
  },
  stormy: {
    day: {
      gradient: 'from-gray-600 via-slate-700 to-gray-800',
      bg: 'linear-gradient(135deg, #4b5563 0%, #334155 40%, #1f2937 100%)',
      accent: '#f59e0b',
    },
    night: {
      gradient: 'from-gray-900 via-slate-950 to-black',
      bg: 'linear-gradient(135deg, #111827 0%, #020617 40%, #000000 100%)',
      accent: '#fbbf24',
    },
  },
};

// ── Default/fallback theme ──
export const DEFAULT_THEME = WEATHER_THEMES.sunny.day;

// ── UV Index Levels ──
export const UV_LEVELS = [
  { max: 2, label: 'Low', color: '#22c55e' },
  { max: 5, label: 'Moderate', color: '#eab308' },
  { max: 7, label: 'High', color: '#f97316' },
  { max: 10, label: 'Very High', color: '#ef4444' },
  { max: Infinity, label: 'Extreme', color: '#7c3aed' },
];

// ── AQI Levels ──
export const AQI_LEVELS = [
  { max: 50, label: 'Good', color: '#22c55e', description: 'Air quality is satisfactory' },
  { max: 100, label: 'Moderate', color: '#eab308', description: 'Acceptable quality' },
  { max: 150, label: 'Unhealthy for Sensitive', color: '#f97316', description: 'Sensitive groups may be affected' },
  { max: 200, label: 'Unhealthy', color: '#ef4444', description: 'Everyone may feel effects' },
  { max: 300, label: 'Very Unhealthy', color: '#7c3aed', description: 'Health alert' },
  { max: Infinity, label: 'Hazardous', color: '#991b1b', description: 'Emergency conditions' },
];

// ── Suggested Cities ──
export const SUGGESTED_CITIES = [
  { name: 'London', country: 'GB', lat: 51.5074, lon: -0.1278 },
  { name: 'New York', country: 'US', lat: 40.7128, lon: -74.006 },
  { name: 'Tokyo', country: 'JP', lat: 35.6762, lon: 139.6503 },
  { name: 'Paris', country: 'FR', lat: 48.8566, lon: 2.3522 },
  { name: 'Cairo', country: 'EG', lat: 30.0444, lon: 31.2357 },
  { name: 'Dubai', country: 'AE', lat: 25.2048, lon: 55.2708 },
];
