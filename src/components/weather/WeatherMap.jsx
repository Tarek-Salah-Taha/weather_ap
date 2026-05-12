import { motion } from 'framer-motion';
import { Map } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';

export default function WeatherMap({ latitude, longitude }) {
  if (!latitude || !longitude) return null;

  const mapUrl = `https://maps.googleapis.com/maps/api/staticmap?center=${latitude},${longitude}&zoom=8&size=600x300&maptype=terrain&style=feature:all|element:labels|visibility:off&key=none`;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
      <GlassCard padding="p-4" hover={false}>
        <div className="flex items-center gap-2 mb-3">
          <Map size={14} className="text-white/40" />
          <h3 className="text-[11px] uppercase tracking-widest text-white/40 font-semibold">Location</h3>
        </div>
        <div className="relative w-full h-36 rounded-xl overflow-hidden bg-white/5">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Map size={32} className="text-white/20 mx-auto mb-2" />
              <p className="text-xs text-white/30">{latitude.toFixed(2)}°, {longitude.toFixed(2)}°</p>
            </div>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
