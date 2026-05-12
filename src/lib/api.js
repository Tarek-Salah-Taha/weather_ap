const GEO_BASE = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_BASE = 'https://api.open-meteo.com/v1/forecast';
const AIR_QUALITY_BASE = 'https://air-quality-api.open-meteo.com/v1/air-quality';

/**
 * Search for cities by name — returns up to 5 results for autocomplete.
 */
export async function geocodeCity(query) {
  if (!query || query.length < 2) return [];
  const res = await fetch(
    `${GEO_BASE}?name=${encodeURIComponent(query)}&count=6&language=en&format=json`
  );
  if (!res.ok) throw new Error('Geocoding failed');
  const data = await res.json();
  if (!data.results) return [];
  return data.results.map((r) => ({
    id: r.id,
    name: r.name,
    country: r.country,
    countryCode: r.country_code,
    admin1: r.admin1 || '',
    latitude: r.latitude,
    longitude: r.longitude,
    timezone: r.timezone,
  }));
}

/**
 * Reverse geocode coordinates to city name.
 */
export async function reverseGeocode(lat, lon) {
  const res = await fetch(
    `${GEO_BASE}?name=&latitude=${lat}&longitude=${lon}&count=1&language=en&format=json`
  );
  // Open-Meteo doesn't have reverse geocoding, so we use a workaround
  // We'll just return the coordinates and let the weather API timezone handle it
  return { latitude: lat, longitude: lon, name: 'My Location', countryCode: '' };
}

/**
 * Fetch all weather data in one call: current + hourly (48h) + daily (7 days).
 */
export async function getWeatherData(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'rain',
      'snowfall',
      'weather_code',
      'cloud_cover',
      'pressure_msl',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
    ].join(','),
    hourly: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'precipitation_probability',
      'precipitation',
      'weather_code',
      'visibility',
      'wind_speed_10m',
      'uv_index',
      'is_day',
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'apparent_temperature_max',
      'apparent_temperature_min',
      'sunrise',
      'sunset',
      'uv_index_max',
      'precipitation_sum',
      'precipitation_probability_max',
      'wind_speed_10m_max',
      'wind_direction_10m_dominant',
    ].join(','),
    timezone: 'auto',
    forecast_days: '7',
  });

  const res = await fetch(`${WEATHER_BASE}?${params}`);
  if (!res.ok) throw new Error('Weather data fetch failed');
  return res.json();
}

/**
 * Fetch air quality data.
 */
export async function getAirQualityData(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: ['us_aqi', 'pm10', 'pm2_5', 'carbon_monoxide', 'nitrogen_dioxide', 'sulphur_dioxide', 'ozone'].join(','),
    timezone: 'auto',
  });

  const res = await fetch(`${AIR_QUALITY_BASE}?${params}`);
  if (!res.ok) throw new Error('Air quality data fetch failed');
  return res.json();
}
