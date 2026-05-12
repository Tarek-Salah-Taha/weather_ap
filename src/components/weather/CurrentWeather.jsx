import { motion } from 'framer-motion';
import { Heart, ArrowDown, ArrowUp, Droplets, Wind } from 'lucide-react';
import WeatherIcon from '@/components/ui/WeatherIcon';
import { getWeatherCondition, formatTemperature, formatWindSpeed, convertToFlag } from '@/lib/utils';
import useWeatherStore from '@/store/useWeatherStore';

export default function CurrentWeather({ current, daily, city }) {
  const { unit, windUnit, toggleFavorite, isFavorite } = useWeatherStore();

  if (!current) return null;

  const condition = getWeatherCondition(current.weather_code);
  const isDay = current.is_day === 1;
  const todayHigh = daily?.temperature_2m_max?.[0];
  const todayLow = daily?.temperature_2m_min?.[0];
  const favorite = isFavorite(city);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center py-6 relative"
    >
      {/* City Name + Favorite */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <h1 className="text-xl md:text-2xl font-display font-semibold text-white/90 tracking-tight">
          {city?.name || 'Unknown'}
          {city?.countryCode && (
            <span className="ml-2 text-lg">{convertToFlag(city.countryCode)}</span>
          )}
        </h1>
        {city && (
          <motion.button
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => toggleFavorite(city)}
            className="transition-colors"
            aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart
              size={20}
              className={favorite ? 'fill-rose-400 text-rose-400' : 'text-white/30 hover:text-white/60'}
            />
          </motion.button>
        )}
      </div>

      {/* Weather Icon */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        className="flex justify-center mb-4"
      >
        <WeatherIcon code={current.weather_code} isDay={isDay} size="2xl" animated />
      </motion.div>

      {/* Temperature */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mb-2"
      >
        <span className="text-7xl md:text-8xl font-display font-bold text-white tracking-tighter">
          {formatTemperature(current.temperature_2m, unit)}
        </span>
      </motion.div>

      {/* Condition Label */}
      <p className="text-lg text-white/70 font-medium mb-1">{condition.label}</p>

      {/* Feels Like */}
      <p className="text-sm text-white/50 mb-5">
        Feels like {formatTemperature(current.apparent_temperature, unit)}
      </p>

      {/* High / Low + Quick Stats */}
      <div className="flex items-center justify-center gap-6 text-sm text-white/60">
        <div className="flex items-center gap-1.5">
          <ArrowUp size={14} className="text-orange-300" />
          <span>{formatTemperature(todayHigh, unit)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <ArrowDown size={14} className="text-blue-300" />
          <span>{formatTemperature(todayLow, unit)}</span>
        </div>
        <div className="w-px h-4 bg-white/20" />
        <div className="flex items-center gap-1.5">
          <Droplets size={14} className="text-blue-300" />
          <span>{current.relative_humidity_2m}%</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Wind size={14} className="text-white/50" />
          <span>{formatWindSpeed(current.wind_speed_10m, windUnit)}</span>
        </div>
      </div>
    </motion.div>
  );
}
