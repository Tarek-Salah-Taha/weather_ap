import { motion } from 'framer-motion';

export default function GlassCard({
  children,
  className = '',
  hover = true,
  padding = 'p-5',
  onClick,
  ...props
}) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.02, y: -2 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onClick={onClick}
      className={`
        relative overflow-hidden rounded-2xl border
        bg-white/20 dark:bg-slate-800/30
        border-white/30 dark:border-slate-700/40
        backdrop-blur-xl shadow-lg
        dark:shadow-black/20
        transition-colors duration-300
        ${onClick ? 'cursor-pointer' : ''}
        ${padding}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
}
