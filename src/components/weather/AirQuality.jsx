import { motion } from 'framer-motion';
import { Wind } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import { getAQIInfo } from '@/lib/utils';

export default function AirQuality({ airQuality }) {
  if (!airQuality?.current) return null;

  const aqi = airQuality.current.us_aqi;
  const info = getAQIInfo(aqi);

  const pollutants = [
    { label: 'PM2.5', value: airQuality.current.pm2_5, max: 75, unit: 'μg/m³' },
    { label: 'PM10', value: airQuality.current.pm10, max: 150, unit: 'μg/m³' },
    { label: 'O₃', value: airQuality.current.ozone, max: 180, unit: 'μg/m³' },
    { label: 'NO₂', value: airQuality.current.nitrogen_dioxide, max: 200, unit: 'μg/m³' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35 }}
    >
      <GlassCard padding="p-4" hover={false}>
        <div className="flex items-center gap-2 mb-4">
          <Wind size={14} className="text-white/40" />
          <h3 className="text-[11px] uppercase tracking-widest text-white/40 font-semibold">
            Air Quality
          </h3>
        </div>

        {/* AQI Badge */}
        <div className="flex items-center gap-4 mb-5">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-display font-bold text-white"
            style={{ backgroundColor: info.color + '30', border: `2px solid ${info.color}50` }}
          >
            {aqi != null ? Math.round(aqi) : '--'}
          </div>
          <div>
            <p className="text-lg font-display font-bold text-white/90">{info.label}</p>
            <p className="text-xs text-white/40">{info.description}</p>
          </div>
        </div>

        {/* Pollutant Bars */}
        <div className="space-y-3">
          {pollutants.map((p) => {
            if (p.value == null) return null;
            const pct = Math.min((p.value / p.max) * 100, 100);
            return (
              <div key={p.label}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-white/50">{p.label}</span>
                  <span className="text-xs text-white/60 font-medium">
                    {Math.round(p.value)} {p.unit}
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: info.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </GlassCard>
    </motion.div>
  );
}
