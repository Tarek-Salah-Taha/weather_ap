import { motion } from 'framer-motion';
import { X, Clock } from 'lucide-react';
import { convertToFlag } from '@/lib/utils';
import useWeatherStore from '@/store/useWeatherStore';

export default function RecentSearches({ onCitySelect }) {
  const { recentSearches, removeRecent } = useWeatherStore();

  if (recentSearches.length === 0) return null;

  return (
    <div className="w-full max-w-md mx-auto mt-3">
      <div className="flex items-center gap-2 mb-2 px-1">
        <Clock size={12} className="text-white/30" />
        <span className="text-[10px] uppercase tracking-widest text-white/30 font-medium">
          Recent
        </span>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {recentSearches.map((city) => (
          <motion.div
            key={`${city.latitude}-${city.longitude}`}
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full
              bg-white/10 dark:bg-slate-800/30
              border border-white/15 dark:border-slate-700/30
              backdrop-blur-sm
              text-white/70 text-xs whitespace-nowrap
              hover:bg-white/15 dark:hover:bg-slate-700/30
              transition-colors cursor-pointer flex-shrink-0 group"
          >
            <span onClick={() => onCitySelect(city)}>
              {convertToFlag(city.countryCode)} {city.name}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeRecent(city);
              }}
              className="ml-0.5 opacity-0 group-hover:opacity-100 hover:text-white transition-all"
              aria-label={`Remove ${city.name}`}
            >
              <X size={10} />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
