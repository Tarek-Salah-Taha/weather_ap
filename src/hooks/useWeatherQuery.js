import { useQuery } from '@tanstack/react-query';
import { geocodeCity, getWeatherData, getAirQualityData } from '@/lib/api';
import { useDebouncedValue } from './useDebouncedValue';

/**
 * Hook for geocoding search — debounced autocomplete.
 */
export function useGeocode(query) {
  const debouncedQuery = useDebouncedValue(query, 350);

  return useQuery({
    queryKey: ['geocode', debouncedQuery],
    queryFn: () => geocodeCity(debouncedQuery),
    enabled: debouncedQuery.length >= 2,
    staleTime: 5 * 60 * 1000, // 5 min
    placeholderData: (prev) => prev,
  });
}

/**
 * Hook for all weather data (current + hourly + daily).
 */
export function useWeatherData(latitude, longitude) {
  return useQuery({
    queryKey: ['weather', latitude, longitude],
    queryFn: () => getWeatherData(latitude, longitude),
    enabled: latitude != null && longitude != null,
    staleTime: 10 * 60 * 1000, // 10 min
    refetchInterval: 10 * 60 * 1000,
    retry: 2,
  });
}

/**
 * Hook for air quality data.
 */
export function useAirQuality(latitude, longitude) {
  return useQuery({
    queryKey: ['airQuality', latitude, longitude],
    queryFn: () => getAirQualityData(latitude, longitude),
    enabled: latitude != null && longitude != null,
    staleTime: 30 * 60 * 1000, // 30 min
    refetchInterval: 30 * 60 * 1000,
    retry: 2,
  });
}
