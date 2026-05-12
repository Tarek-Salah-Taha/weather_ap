import { useEffect, useCallback } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AnimatePresence } from 'framer-motion';
import useWeatherStore from '@/store/useWeatherStore';
import { useWeatherData, useAirQuality } from '@/hooks/useWeatherQuery';
import { useGeolocation } from '@/hooks/useGeolocation';
import AppShell from '@/components/layout/AppShell';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WeatherDashboard from '@/pages/WeatherDashboard';
import EmptyState from '@/components/ui/EmptyState';
import ErrorState from '@/components/ui/ErrorState';
import { WeatherSkeleton } from '@/components/ui/Skeleton';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 2,
    },
  },
});

function WeatherApp() {
  const { selectedCity, setSelectedCity } = useWeatherStore();
  const lat = selectedCity?.latitude;
  const lon = selectedCity?.longitude;

  const {
    data: weather,
    isLoading: weatherLoading,
    error: weatherError,
    refetch: refetchWeather,
  } = useWeatherData(lat, lon);

  const { data: airQuality } = useAirQuality(lat, lon);
  const { position, isLoading: geoLoading, requestLocation } = useGeolocation();

  // When geolocation returns, set city
  useEffect(() => {
    if (position) {
      setSelectedCity({
        name: 'My Location',
        countryCode: '',
        latitude: position.latitude,
        longitude: position.longitude,
      });
    }
  }, [position, setSelectedCity]);

  const handleCitySelect = useCallback(
    (city) => {
      setSelectedCity(city);
    },
    [setSelectedCity]
  );

  // Determine background weather code
  const weatherCode = weather?.current?.weather_code ?? null;
  const isDay = weather?.current?.is_day === 1;

  return (
    <AppShell weatherCode={weatherCode} isDay={isDay}>
      <Header
        onCitySelect={handleCitySelect}
        onGeolocation={requestLocation}
        geoLoading={geoLoading}
      />

      <main className="flex-1 flex flex-col items-center justify-start mt-2">
        <AnimatePresence mode="wait">
          {!selectedCity ? (
            <EmptyState key="empty" onCitySelect={handleCitySelect} />
          ) : weatherLoading ? (
            <WeatherSkeleton key="loading" />
          ) : weatherError ? (
            <ErrorState
              key="error"
              error={weatherError}
              onRetry={refetchWeather}
            />
          ) : weather ? (
            <WeatherDashboard
              key="dashboard"
              weather={weather}
              airQuality={airQuality}
              city={selectedCity}
            />
          ) : null}
        </AnimatePresence>
      </main>

      <Footer />
    </AppShell>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WeatherApp />
    </QueryClientProvider>
  );
}
