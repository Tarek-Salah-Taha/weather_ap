import { motion } from 'framer-motion';
import {
  Droplets, Wind, Eye, Gauge, Sunrise, Sunset, Sun, Thermometer, CloudRain, Navigation,
} from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import CircularProgress from '@/components/ui/CircularProgress';
import {
  formatWindSpeed, formatVisibility, formatPressure, formatTime,
  getWindDirection, getUVInfo,
} from '@/lib/utils';
import useWeatherStore from '@/store/useWeatherStore';

function DetailCard({ icon: Icon, label, value, subValue, children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <GlassCard padding="p-4" className="h-full">
        <div className="flex items-center gap-2 mb-3">
          <Icon size={14} className="text-white/40" />
          <span className="text-[11px] uppercase tracking-widest text-white/40 font-semibold">
            {label}
          </span>
        </div>
        {children || (
          <div>
            <p className="text-2xl font-display font-bold text-white/90">{value}</p>
            {subValue && (
              <p className="text-xs text-white/40 mt-1">{subValue}</p>
            )}
          </div>
        )}
      </GlassCard>
    </motion.div>
  );
}

export default function WeatherDetails({ current, daily, hourly }) {
  const { windUnit } = useWeatherStore();

  if (!current) return null;

  const todaySunrise = daily?.sunrise?.[0];
  const todaySunset = daily?.sunset?.[0];
  const uvIndex = daily?.uv_index_max?.[0];
  const uvInfo = getUVInfo(uvIndex);

  // Find current hour's visibility from hourly data
  const currentHour = new Date().getHours();
  const todayStr = new Date().toISOString().split('T')[0];
  let visibility = null;
  if (hourly?.time && hourly?.visibility) {
    const idx = hourly.time.findIndex((t) => {
      const d = new Date(t);
      return d.toISOString().split('T')[0] === todayStr && d.getHours() === currentHour;
    });
    if (idx >= 0) visibility = hourly.visibility[idx];
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
      {/* Humidity */}
      <DetailCard icon={Droplets} label="Humidity" delay={0.05}>
        <div className="flex items-center gap-3">
          <CircularProgress
            value={current.relative_humidity_2m}
            max={100}
            size={56}
            strokeWidth={5}
            color="#60a5fa"
            label={`${current.relative_humidity_2m}%`}
          />
          <div>
            <p className="text-lg font-display font-bold text-white/90">
              {current.relative_humidity_2m}%
            </p>
            <p className="text-xs text-white/40">
              {current.relative_humidity_2m > 70 ? 'High' : current.relative_humidity_2m > 40 ? 'Comfortable' : 'Low'}
            </p>
          </div>
        </div>
      </DetailCard>

      {/* Wind */}
      <DetailCard icon={Wind} label="Wind" delay={0.1}>
        <div className="flex items-center gap-3">
          <div className="relative w-12 h-12 flex items-center justify-center">
            <Navigation
              size={24}
              className="text-white/60"
              style={{ transform: `rotate(${(current.wind_direction_10m || 0) + 180}deg)` }}
            />
          </div>
          <div>
            <p className="text-lg font-display font-bold text-white/90">
              {formatWindSpeed(current.wind_speed_10m, windUnit)}
            </p>
            <p className="text-xs text-white/40">
              {getWindDirection(current.wind_direction_10m)}
              {current.wind_gusts_10m && ` · Gusts ${formatWindSpeed(current.wind_gusts_10m, windUnit)}`}
            </p>
          </div>
        </div>
      </DetailCard>

      {/* UV Index */}
      <DetailCard icon={Sun} label="UV Index" delay={0.15}>
        <div className="flex items-center gap-3">
          <CircularProgress
            value={uvIndex || 0}
            max={11}
            size={56}
            strokeWidth={5}
            color={uvInfo.color}
            label={uvIndex != null ? Math.round(uvIndex).toString() : '--'}
          />
          <div>
            <p className="text-lg font-display font-bold text-white/90">
              {uvInfo.label}
            </p>
            <p className="text-xs text-white/40">
              {uvIndex != null && uvIndex > 5 ? 'Use sun protection' : 'Low risk'}
            </p>
          </div>
        </div>
      </DetailCard>

      {/* Visibility */}
      <DetailCard
        icon={Eye}
        label="Visibility"
        value={formatVisibility(visibility)}
        subValue={visibility && visibility >= 10000 ? 'Clear conditions' : 'Reduced visibility'}
        delay={0.2}
      />

      {/* Pressure */}
      <DetailCard
        icon={Gauge}
        label="Pressure"
        value={formatPressure(current.pressure_msl)}
        subValue="Sea level"
        delay={0.25}
      />

      {/* Sunrise & Sunset */}
      <DetailCard icon={Sunrise} label="Sun" delay={0.3}>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Sunrise size={14} className="text-amber-300" />
            <span className="text-sm text-white/70">
              {formatTime(todaySunrise)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Sunset size={14} className="text-orange-400" />
            <span className="text-sm text-white/70">
              {formatTime(todaySunset)}
            </span>
          </div>
        </div>
      </DetailCard>
    </div>
  );
}
