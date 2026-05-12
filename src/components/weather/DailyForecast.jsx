import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import WeatherIcon from '@/components/ui/WeatherIcon';
import TemperatureBar from '@/components/ui/TemperatureBar';
import { formatDay, formatTemperature, getWeatherCondition } from '@/lib/utils';
import useWeatherStore from '@/store/useWeatherStore';

export default function DailyForecast({ daily }) {
  const { unit } = useWeatherStore();

  const { weekMin, weekMax, days } = useMemo(() => {
    if (!daily?.time) return { weekMin: 0, weekMax: 30, days: [] };
    const mins = daily.temperature_2m_min;
    const maxs = daily.temperature_2m_max;
    return {
      weekMin: Math.min(...mins),
      weekMax: Math.max(...maxs),
      days: daily.time.map((date, i) => ({
        date,
        code: daily.weather_code[i],
        min: mins[i],
        max: maxs[i],
        precipProb: daily.precipitation_probability_max?.[i],
      })),
    };
  }, [daily]);

  if (days.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <GlassCard padding="p-4" hover={false}>
        <div className="flex items-center gap-2 mb-3">
          <Calendar size={14} className="text-white/40" />
          <h3 className="text-xs uppercase tracking-widest text-white/40 font-semibold">
            7-Day Forecast
          </h3>
        </div>

        <div className="space-y-0.5">
          {days.map((day, i) => {
            const condition = getWeatherCondition(day.code);
            return (
              <motion.div
                key={day.date}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i }}
                className={`flex items-center gap-3 py-2.5 px-2 rounded-xl transition-colors
                  ${i === 0 ? 'bg-white/10 dark:bg-slate-700/20' : 'hover:bg-white/5'}`}
              >
                {/* Day name */}
                <span className={`text-sm w-20 flex-shrink-0 ${i === 0 ? 'text-white font-semibold' : 'text-white/70'}`}>
                  {formatDay(day.date)}
                </span>

                {/* Weather icon */}
                <div className="flex-shrink-0">
                  <WeatherIcon code={day.code} size="sm" animated={false} />
                </div>

                {/* Precipitation probability */}
                <span className="text-[11px] text-blue-300/60 w-8 text-right flex-shrink-0">
                  {day.precipProb > 0 ? `${day.precipProb}%` : ''}
                </span>

                {/* Min temp */}
                <span className="text-sm text-white/40 w-10 text-right flex-shrink-0">
                  {formatTemperature(day.min, unit)}
                </span>

                {/* Temperature bar */}
                <div className="flex-1 min-w-[60px] mx-2">
                  <TemperatureBar
                    min={day.min}
                    max={day.max}
                    weekMin={weekMin}
                    weekMax={weekMax}
                    unit={unit}
                  />
                </div>

                {/* Max temp */}
                <span className="text-sm text-white/90 font-medium w-10 flex-shrink-0">
                  {formatTemperature(day.max, unit)}
                </span>
              </motion.div>
            );
          })}
        </div>
      </GlassCard>
    </motion.div>
  );
}
