import { motion } from 'framer-motion';
import { CloudSun, MapPin } from 'lucide-react';
import { SUGGESTED_CITIES } from '@/lib/constants';
import { convertToFlag } from '@/lib/utils';

export default function EmptyState({ onCitySelect }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center justify-center text-center py-16 px-6 max-w-lg mx-auto"
    >
      {/* Animated Icon */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
        className="mb-8"
      >
        <div className="relative">
          <CloudSun size={80} strokeWidth={1} className="text-white/60 dark:text-slate-400" />
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="absolute -inset-4 rounded-full bg-yellow-400/10 blur-xl"
          />
        </div>
      </motion.div>

      <h2 className="text-2xl font-display font-bold text-white/90 dark:text-white/90 mb-3">
        Discover Your Weather
      </h2>
      <p className="text-white/60 dark:text-slate-400 mb-10 text-sm leading-relaxed max-w-sm">
        Search for any city in the world to get real-time weather conditions, hourly forecasts, and more.
      </p>

      {/* Suggested Cities */}
      <div className="w-full">
        <p className="text-xs uppercase tracking-widest text-white/40 dark:text-slate-500 mb-4 font-medium">
          Popular Cities
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {SUGGESTED_CITIES.map((city) => (
            <motion.button
              key={city.name}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onCitySelect(city)}
              className="flex items-center gap-2 px-4 py-2 rounded-full 
                bg-white/10 dark:bg-slate-800/40 
                border border-white/20 dark:border-slate-700/40
                backdrop-blur-sm
                hover:bg-white/20 dark:hover:bg-slate-700/40
                text-white/80 dark:text-slate-300 text-sm
                transition-colors duration-200"
            >
              <MapPin size={12} />
              <span>{city.name}</span>
              <span className="text-xs">{convertToFlag(city.country)}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
