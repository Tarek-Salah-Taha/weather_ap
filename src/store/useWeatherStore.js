import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useWeatherStore = create(
  persist(
    (set, get) => ({
      // ── Theme ──
      theme: 'dark',
      toggleTheme: () =>
        set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),

      // ── Units ──
      unit: 'celsius',
      windUnit: 'kmh',
      toggleUnit: () =>
        set((s) => ({ unit: s.unit === 'celsius' ? 'fahrenheit' : 'celsius' })),
      toggleWindUnit: () =>
        set((s) => ({ windUnit: s.windUnit === 'kmh' ? 'mph' : 'kmh' })),

      // ── Selected City ──
      selectedCity: null,
      setSelectedCity: (city) => {
        set({ selectedCity: city });
        if (city) {
          get().addRecent(city);
        }
      },

      // ── Recent Searches ──
      recentSearches: [],
      addRecent: (city) =>
        set((s) => {
          const filtered = s.recentSearches.filter(
            (c) => !(c.latitude === city.latitude && c.longitude === city.longitude)
          );
          return { recentSearches: [city, ...filtered].slice(0, 5) };
        }),
      removeRecent: (city) =>
        set((s) => ({
          recentSearches: s.recentSearches.filter(
            (c) => !(c.latitude === city.latitude && c.longitude === city.longitude)
          ),
        })),

      // ── Favorites ──
      favorites: [],
      toggleFavorite: (city) =>
        set((s) => {
          const exists = s.favorites.some(
            (c) => c.latitude === city.latitude && c.longitude === city.longitude
          );
          if (exists) {
            return {
              favorites: s.favorites.filter(
                (c) => !(c.latitude === city.latitude && c.longitude === city.longitude)
              ),
            };
          }
          return { favorites: [...s.favorites, city].slice(0, 10) };
        }),
      isFavorite: (city) => {
        if (!city) return false;
        return get().favorites.some(
          (c) => c.latitude === city.latitude && c.longitude === city.longitude
        );
      },
    }),
    {
      name: 'atmosphere-weather-storage',
      partialize: (state) => ({
        theme: state.theme,
        unit: state.unit,
        windUnit: state.windUnit,
        recentSearches: state.recentSearches,
        favorites: state.favorites,
        selectedCity: state.selectedCity,
      }),
    }
  )
);

export default useWeatherStore;
