export function ProgressBar({ fulfilled, needed, className = '', showPercent = false }) {
  const pct = needed > 0 ? Math.min(100, Math.round((fulfilled / needed) * 100)) : 0;
  const isUrgent = needed > 0 && pct < 50;
  const isComplete = pct === 100;
  return (
    <div className={className}>
      <div className="flex items-center justify-between text-xs mb-1.5">
        <span className="font-medium tabular-nums">{fulfilled} / {needed}</span>
        <span className={`font-medium tabular-nums ${isUrgent ? 'text-accent-600' : 'text-textSecondary'}`}>
          {pct}%
        </span>
      </div>
      <div className="h-2 bg-stone-200 rounded-full overflow-hidden relative">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${
            isComplete ? 'bg-available' : isUrgent ? 'bg-accent-500' : 'bg-primary-500'
          } ${!isComplete && pct > 0 ? 'bg-gradient-to-r from-primary-500 via-primary-400 to-primary-500 bg-[length:200%_100%] animate-shimmer' : ''}`}
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${pct}% fulfilled`}
        />
        {isComplete && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" aria-hidden="true" />
        )}
      </div>
      {showPercent && (
        <p className="text-xs text-textSecondary mt-1">{pct}% fulfilled</p>
      )}
    </div>
  );
}