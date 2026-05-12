import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getWeatherTheme } from '@/lib/utils';

export default function DynamicBackground({ weatherCode, isDay = true }) {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    const newTheme = getWeatherTheme(weatherCode, isDay);
    setTheme(newTheme);
  }, [weatherCode, isDay]);

  const bg = theme?.bg || 'linear-gradient(135deg, #3b82f6 0%, #6366f1 40%, #8b5cf6 100%)';

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={bg}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.5 }}
        className="fixed inset-0 -z-10"
        style={{ background: bg, backgroundSize: '200% 200%' }}
      >
        {/* Animated gradient overlay */}
        <div
          className="absolute inset-0 opacity-30 animate-gradient-shift"
          style={{
            background: 'radial-gradient(ellipse at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)',
            backgroundSize: '200% 200%',
          }}
        />

        {/* Subtle noise texture overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }} />
      </motion.div>
    </AnimatePresence>
  );
}
