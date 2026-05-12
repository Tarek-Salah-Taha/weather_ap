import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MapPin } from 'lucide-react';
import { convertToFlag } from '@/lib/utils';
import useWeatherStore from '@/store/useWeatherStore';

export default function FavoriteCities({ onCitySelect }) {
  const { favorites, toggleFavorite } = useWeatherStore();

  if (favorites.length === 0) return null;

  return (
    <div className="w-full max-w-md mx-auto mt-2">
      <div className="flex items-center gap-2 mb-2 px-1">
        <Heart size={12} className="text-rose-400/60" />
        <span className="text-[10px] uppercase tracking-widest text-white/30 font-medium">
          Favorites
        </span>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        <AnimatePresence>
          {favorites.map((city) => (
            <motion.button
              key={`${city.latitude}-${city.longitude}`}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onCitySelect(city)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full
                bg-rose-500/10 dark:bg-rose-500/10
                border border-rose-400/20 dark:border-rose-400/20
                backdrop-blur-sm
                text-white/70 text-xs whitespace-nowrap
                hover:bg-rose-500/20
                transition-colors flex-shrink-0"
            >
              <MapPin size={10} />
              <span>{convertToFlag(city.countryCode)} {city.name}</span>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
