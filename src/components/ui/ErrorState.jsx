import { motion } from 'framer-motion';
import { CloudOff, RefreshCw, WifiOff } from 'lucide-react';

export default function ErrorState({ error, onRetry }) {
  const isNetworkError =
    error?.message?.includes('fetch') || error?.message?.includes('network');

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className="flex flex-col items-center justify-center text-center py-16 px-6 max-w-md mx-auto"
    >
      <motion.div
        animate={{ rotate: [0, -10, 10, -10, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
        className="mb-6"
      >
        {isNetworkError ? (
          <WifiOff size={64} strokeWidth={1} className="text-white/40" />
        ) : (
          <CloudOff size={64} strokeWidth={1} className="text-white/40" />
        )}
      </motion.div>

      <h2 className="text-xl font-display font-bold text-white/90 mb-2">
        {isNetworkError ? 'Connection Lost' : 'Something Went Wrong'}
      </h2>
      <p className="text-white/50 text-sm mb-8 leading-relaxed">
        {isNetworkError
          ? "We couldn't reach the weather service. Check your internet connection and try again."
          : error?.message || "We couldn't load the weather data. Please try again."}
      </p>

      {onRetry && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRetry}
          className="flex items-center gap-2 px-6 py-3 rounded-full
            bg-white/15 hover:bg-white/25 
            border border-white/20
            backdrop-blur-sm
            text-white font-medium text-sm
            transition-colors duration-200"
        >
          <RefreshCw size={16} />
          Try Again
        </motion.button>
      )}
    </motion.div>
  );
}
