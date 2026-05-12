export function SkeletonLine({ className = '', width = 'w-full' }) {
  return (
    <div
      className={`h-4 rounded-lg bg-white/20 dark:bg-slate-700/40 animate-shimmer bg-[length:200%_100%] bg-gradient-to-r from-transparent via-white/30 to-transparent ${width} ${className}`}
    />
  );
}

export function SkeletonCircle({ size = 'w-12 h-12', className = '' }) {
  return (
    <div
      className={`rounded-full bg-white/20 dark:bg-slate-700/40 animate-shimmer bg-[length:200%_100%] bg-gradient-to-r from-transparent via-white/30 to-transparent ${size} ${className}`}
    />
  );
}

export function SkeletonCard({ className = '' }) {
  return (
    <div
      className={`rounded-2xl border border-white/20 dark:border-slate-700/30 bg-white/10 dark:bg-slate-800/20 backdrop-blur-xl p-5 space-y-4 ${className}`}
    >
      <SkeletonLine width="w-1/3" />
      <SkeletonLine width="w-2/3" />
      <SkeletonLine width="w-1/2" />
      <div className="flex gap-3 pt-2">
        <SkeletonCircle size="w-8 h-8" />
        <SkeletonCircle size="w-8 h-8" />
        <SkeletonCircle size="w-8 h-8" />
      </div>
    </div>
  );
}

export function WeatherSkeleton() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 space-y-6 animate-fade-in">
      {/* Current weather skeleton */}
      <div className="rounded-2xl border border-white/20 dark:border-slate-700/30 bg-white/10 dark:bg-slate-800/20 backdrop-blur-xl p-8 text-center space-y-4">
        <SkeletonCircle size="w-20 h-20 mx-auto" />
        <SkeletonLine width="w-32 mx-auto" className="h-10" />
        <SkeletonLine width="w-48 mx-auto" />
        <SkeletonLine width="w-24 mx-auto" />
      </div>

      {/* Hourly skeleton */}
      <div className="rounded-2xl border border-white/20 dark:border-slate-700/30 bg-white/10 dark:bg-slate-800/20 backdrop-blur-xl p-5">
        <SkeletonLine width="w-32 mb-4" />
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-2 min-w-[60px]">
              <SkeletonLine width="w-10" className="h-3" />
              <SkeletonCircle size="w-8 h-8" />
              <SkeletonLine width="w-8" className="h-3" />
            </div>
          ))}
        </div>
      </div>

      {/* Grid skeleton */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  );
}
