import { motion } from 'framer-motion';
import { Moon, Sun, Thermometer } from 'lucide-react';
import SearchBar from '@/components/search/SearchBar';
import RecentSearches from '@/components/search/RecentSearches';
import FavoriteCities from '@/components/search/FavoriteCities';
import useWeatherStore from '@/store/useWeatherStore';

export default function Header({ onCitySelect, onGeolocation, geoLoading }) {
  const { theme, toggleTheme, unit, toggleUnit } = useWeatherStore();

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full pt-6 pb-2 px-4"
    >
      <div className="max-w-5xl mx-auto">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-xl font-display font-bold text-white/90 tracking-tight">
            Atmosphere
          </h1>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleUnit}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/60 hover:text-white/90 hover:bg-white/15 text-xs font-medium transition-all"
              aria-label="Toggle temperature unit"
            >
              <Thermometer size={12} />
              {unit === 'celsius' ? '°C' : '°F'}
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-white/10 border border-white/15 text-white/60 hover:text-white/90 hover:bg-white/15 transition-all"
              aria-label="Toggle dark mode"
            >
              <motion.div
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
              </motion.div>
            </button>
          </div>
        </div>

        {/* Search */}
        <SearchBar
          onCitySelect={onCitySelect}
          onGeolocation={onGeolocation}
          geoLoading={geoLoading}
        />
        <RecentSearches onCitySelect={onCitySelect} />
        <FavoriteCities onCitySelect={onCitySelect} />
      </div>
    </motion.header>
  );
}
