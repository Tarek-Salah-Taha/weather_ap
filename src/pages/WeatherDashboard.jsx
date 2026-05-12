import { motion } from 'framer-motion';
import CurrentWeather from '@/components/weather/CurrentWeather';
import HourlyForecast from '@/components/weather/HourlyForecast';
import DailyForecast from '@/components/weather/DailyForecast';
import WeatherDetails from '@/components/weather/WeatherDetails';
import AirQuality from '@/components/weather/AirQuality';
import WeatherMap from '@/components/weather/WeatherMap';

export default function WeatherDashboard({ weather, airQuality, city }) {
  if (!weather) return null;

  const { current, hourly, daily } = weather;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-5xl mx-auto px-4 pb-8 space-y-5"
    >
      {/* Hero: Current Weather */}
      <CurrentWeather current={current} daily={daily} city={city} />

      {/* Hourly Forecast */}
      <HourlyForecast hourly={hourly} />

      {/* Two-column layout for desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* 7-Day Forecast */}
        <DailyForecast daily={daily} />

        {/* Weather Details Grid */}
        <div className="space-y-5">
          <WeatherDetails current={current} daily={daily} hourly={hourly} />
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <AirQuality airQuality={airQuality} />
        <WeatherMap latitude={city?.latitude} longitude={city?.longitude} />
      </div>
    </motion.div>
  );
}
