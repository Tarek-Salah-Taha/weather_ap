import { useEffect } from 'react';
import useWeatherStore from '@/store/useWeatherStore';
import DynamicBackground from '@/components/atmosphere/DynamicBackground';
import WeatherParticles from '@/components/atmosphere/WeatherParticles';

export default function AppShell({ children, weatherCode, isDay }) {
  const { theme } = useWeatherStore();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <div className="min-h-screen relative">
      <DynamicBackground weatherCode={weatherCode} isDay={isDay} />
      <WeatherParticles weatherCode={weatherCode} />
      <div className="relative z-10 min-h-screen flex flex-col">
        {children}
      </div>
    </div>
  );
}
