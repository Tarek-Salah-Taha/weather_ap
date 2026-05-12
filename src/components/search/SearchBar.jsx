import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Loader2, MapPin } from 'lucide-react';
import { useGeocode } from '@/hooks/useWeatherQuery';
import { convertToFlag } from '@/lib/utils';

export default function SearchBar({ onCitySelect, onGeolocation, geoLoading }) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);

  const { data: results = [], isLoading } = useGeocode(query);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (
        dropdownRef.current && !dropdownRef.current.contains(e.target) &&
        inputRef.current && !inputRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Show dropdown when results arrive
  useEffect(() => {
    if (results.length > 0 && query.length >= 2) {
      setIsOpen(true);
      setHighlightIndex(-1);
    }
  }, [results, query]);

  function handleSelect(city) {
    onCitySelect(city);
    setQuery('');
    setIsOpen(false);
    inputRef.current?.blur();
  }

  function handleKeyDown(e) {
    if (!isOpen || results.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1));
    } else if (e.key === 'Enter' && highlightIndex >= 0) {
      e.preventDefault();
      handleSelect(results[highlightIndex]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  }

  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Search Input */}
      <div className="relative flex items-center">
        <div className="absolute left-4 text-white/40">
          {isLoading ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <Search size={18} />
          )}
        </div>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search for a city..."
          className="w-full pl-11 pr-20 py-3.5 rounded-2xl
            bg-white/10 dark:bg-slate-800/40
            border border-white/20 dark:border-slate-700/40
            backdrop-blur-xl
            text-white placeholder-white/40
            text-sm font-sans
            focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/40
            transition-all duration-200"
          aria-label="Search for a city"
          autoComplete="off"
          id="search-input"
        />
        <div className="absolute right-2 flex items-center gap-1">
          {query && (
            <button
              onClick={() => { setQuery(''); setIsOpen(false); }}
              className="p-1.5 rounded-full hover:bg-white/10 text-white/40 hover:text-white/70 transition-colors"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
          <button
            onClick={onGeolocation}
            disabled={geoLoading}
            className="p-2 rounded-xl hover:bg-white/10 text-white/50 hover:text-white/80 transition-colors disabled:opacity-30"
            aria-label="Use my location"
            title="Use my location"
          >
            {geoLoading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <MapPin size={16} />
            )}
          </button>
        </div>
      </div>

      {/* Autocomplete Dropdown */}
      <AnimatePresence>
        {isOpen && results.length > 0 && (
          <motion.div
            ref={dropdownRef}
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 z-50
              rounded-2xl overflow-hidden
              bg-white/15 dark:bg-slate-800/60
              border border-white/20 dark:border-slate-700/40
              backdrop-blur-2xl shadow-xl"
          >
            {results.map((city, index) => (
              <button
                key={`${city.id}-${city.name}`}
                onClick={() => handleSelect(city)}
                onMouseEnter={() => setHighlightIndex(index)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left
                  text-sm transition-colors duration-100
                  ${
                    index === highlightIndex
                      ? 'bg-white/15 dark:bg-slate-700/40'
                      : 'hover:bg-white/10 dark:hover:bg-slate-700/30'
                  }
                  text-white/90`}
              >
                <MapPin size={14} className="text-white/40 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <span className="font-medium">{city.name}</span>
                  {city.admin1 && (
                    <span className="text-white/40 ml-1">, {city.admin1}</span>
                  )}
                </div>
                <span className="text-xs text-white/50 flex-shrink-0">
                  {convertToFlag(city.countryCode)} {city.country}
                </span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
