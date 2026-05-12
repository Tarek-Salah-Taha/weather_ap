import { useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import WeatherIcon from '@/components/ui/WeatherIcon';
import { formatTemperature, formatTime, getCurrentHourIndex } from '@/lib/utils';
import useWeatherStore from '@/store/useWeatherStore';

export default function HourlyForecast({ hourly }) {
  const scrollRef = useRef(null);
  const { unit } = useWeatherStore();

  const currentIndex = useMemo(
    () => getCurrentHourIndex(hourly?.time),
    [hourly?.time]
  );

  // Show next 24 hours from current hour
  const hours = useMemo(() => {
    if (!hourly?.time) return [];
    return Array.from({ length: 24 }, (_, i) => {
      const idx = currentIndex + i;
      if (idx >= hourly.time.length) return null;
      return {
        time: hourly.time[idx],
        temp: hourly.temperature_2m[idx],
        code: hourly.weather_code[idx],
        precip: hourly.precipitation_probability?.[idx],
        isDay: hourly.is_day?.[idx] === 1,
        isCurrent: i === 0,
      };
    }).filter(Boolean);
  }, [hourly, currentIndex]);

  if (hours.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <GlassCard padding="p-4" hover={false}>
        <div className="flex items-center gap-2 mb-4">
          <Clock size={14} className="text-white/40" />
          <h3 className="text-xs uppercase tracking-widest text-white/40 font-semibold">
            Hourly Forecast
          </h3>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-1 overflow-x-auto pb-2 scrollbar-hide cursor-grab active:cursor-grabbing"
          style={{ scrollBehavior: 'smooth' }}
        >
          {hours.map((hour, i) => (
            <div
              key={hour.time}
              className={`flex flex-col items-center gap-2 min-w-[62px] py-3 px-2 rounded-xl transition-colors
                ${hour.isCurrent
                  ? 'bg-white/15 dark:bg-slate-700/30 border border-white/20'
                  : 'hover:bg-white/5'
                }`}
            >
              <span className="text-[11px] text-white/50 font-medium">
                {hour.isCurrent ? 'Now' : formatTime(hour.time)}
              </span>
              <WeatherIcon code={hour.code} isDay={hour.isDay} size="sm" animated={false} />
              <span className="text-sm font-semibold text-white/90">
                {formatTemperature(hour.temp, unit)}
              </span>
              {hour.precip != null && hour.precip > 0 && (
                <span className="text-[10px] text-blue-300/70">
                  {hour.precip}%
                </span>
              )}
            </div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}
