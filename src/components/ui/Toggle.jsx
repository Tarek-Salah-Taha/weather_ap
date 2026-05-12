import { motion } from 'framer-motion';

export default function Toggle({ enabled, onChange, labelLeft, labelRight, className = '' }) {
  return (
    <button
      onClick={onChange}
      className={`relative flex items-center gap-2 text-xs font-medium ${className}`}
      role="switch"
      aria-checked={enabled}
    >
      {labelLeft && (
        <span className={`transition-colors ${!enabled ? 'text-white' : 'text-white/50'}`}>
          {labelLeft}
        </span>
      )}
      <div className="relative w-11 h-6 rounded-full bg-white/20 dark:bg-slate-700/50 border border-white/20 dark:border-slate-600/40 transition-colors">
        <motion.div
          className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md"
          animate={{ left: enabled ? '22px' : '2px' }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </div>
      {labelRight && (
        <span className={`transition-colors ${enabled ? 'text-white' : 'text-white/50'}`}>
          {labelRight}
        </span>
      )}
    </button>
  );
}
