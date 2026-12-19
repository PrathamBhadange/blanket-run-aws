const STATUS_CONFIG = {
  AVAILABLE: { label: 'Available', bg: 'bg-availableBg', text: 'text-available', dot: 'bg-available' },
  CLAIMED: { label: 'Claimed', bg: 'bg-claimedBg', text: 'text-claimed', dot: 'bg-claimed' },
  DELIVERED: { label: 'Delivered', bg: 'bg-deliveredBg', text: 'text-delivered', dot: 'bg-delivered' },
  OPEN: { label: 'Open', bg: 'bg-availableBg', text: 'text-available', dot: 'bg-available' },
  FULFILLED: { label: 'Fulfilled', bg: 'bg-deliveredBg', text: 'text-delivered', dot: 'bg-delivered' },
  URGENT: { label: 'Urgent', bg: 'bg-accent-50', text: 'text-accent-700', dot: 'bg-accent-500' },
  NORMAL: { label: 'Normal', bg: 'bg-stone-100', text: 'text-textSecondary', dot: 'bg-textMuted' },
};

export function StatusPill({ status, size = 'md', showDot = false, className = '' }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.NORMAL;
  const sizes = {
    sm: 'px-2 py-0.5 text-xs gap-1',
    md: 'px-2.5 py-1 text-xs gap-1.5',
    lg: 'px-3 py-1.5 text-sm gap-2',
  };
  return (
    <span
      className={`
        inline-flex items-center font-medium rounded-full
        ${config.bg} ${config.text} ${sizes[size]} ${className}
      `}
    >
      {showDot && <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />}
      {config.label}
    </span>
  );
}