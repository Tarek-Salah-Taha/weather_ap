import { useMemo } from 'react';
import { convertTemp } from '@/lib/utils';

export default function TemperatureBar({ min, max, weekMin, weekMax, unit = 'celsius' }) {
  const { leftPos, rightPos, gradient } = useMemo(() => {
    const lo = convertTemp(weekMin, unit);
    const hi = convertTemp(weekMax, unit);
    const range = hi - lo || 1;
    const minVal = convertTemp(min, unit);
    const maxVal = convertTemp(max, unit);

    const left = ((minVal - lo) / range) * 100;
    const right = ((maxVal - lo) / range) * 100;

    // Gradient goes from cool (blue) to warm (orange/red)
    const midPoint = ((minVal + maxVal) / 2 - lo) / range;
    let grad;
    if (midPoint < 0.3) grad = 'from-blue-400 to-cyan-300';
    else if (midPoint < 0.5) grad = 'from-cyan-400 to-emerald-400';
    else if (midPoint < 0.7) grad = 'from-emerald-400 to-yellow-400';
    else grad = 'from-yellow-400 to-orange-500';

    return { leftPos: Math.max(0, left), rightPos: Math.min(100, right), gradient: grad };
  }, [min, max, weekMin, weekMax, unit]);

  return (
    <div className="relative w-full h-1.5 rounded-full bg-white/10 dark:bg-slate-700/30">
      <div
        className={`absolute top-0 h-full rounded-full bg-gradient-to-r ${gradient} transition-all duration-500`}
        style={{
          left: `${leftPos}%`,
          width: `${Math.max(rightPos - leftPos, 3)}%`,
        }}
      />
    </div>
  );
}
