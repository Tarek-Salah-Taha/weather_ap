import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X, ChevronDown } from 'lucide-react';

export default function WeatherAlerts({ alerts = [] }) {
  const [dismissed, setDismissed] = useState([]);
  const [expanded, setExpanded] = useState(null);
  const visibleAlerts = alerts.filter((a) => !dismissed.includes(a.id));
  if (visibleAlerts.length === 0) return null;

  return (
    <div className="space-y-2 mb-4">
      <AnimatePresence>
        {visibleAlerts.map((alert) => (
          <motion.div key={alert.id} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0 }}
            className={`rounded-2xl overflow-hidden border backdrop-blur-xl ${alert.severity === 'severe' ? 'bg-red-500/15 border-red-500/30' : 'bg-amber-500/15 border-amber-500/30'}`}>
            <div className="flex items-center gap-3 p-4">
              <AlertTriangle size={18} className={alert.severity === 'severe' ? 'text-red-400' : 'text-amber-400'} />
              <p className="flex-1 text-sm text-white/80 font-medium">{alert.title}</p>
              <button onClick={() => setDismissed((d) => [...d, alert.id])} className="p-1 hover:bg-white/10 rounded-full" aria-label="Dismiss">
                <X size={14} className="text-white/40" />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
