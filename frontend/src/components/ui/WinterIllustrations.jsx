// Winter-themed SVG illustrations for empty states and decorative elements

export function Snowflake({ className = '', size = 64, color = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill={color}
      className={className}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <line x1="32" y1="4" x2="32" y2="60" />
        <line x1="4" y1="32" x2="60" y2="32" />
        <line x1="11.3" y1="11.3" x2="46.7" y2="46.7" />
        <line x1="46.7" y1="11.3" x2="11.3" y2="46.7" />
        <circle cx="32" cy="4" r="3" />
        <circle cx="32" cy="60" r="3" />
        <circle cx="4" cy="32" r="3" />
        <circle cx="60" cy="32" r="3" />
        <circle cx="11.3" cy="11.3" r="3" />
        <circle cx="46.7" cy="46.7" r="3" />
        <circle cx="46.7" cy="11.3" r="3" />
        <circle cx="11.3" cy="46.7" r="3" />
      </g>
    </svg>
  );
}

export function PineBranch({ className = '', size = 80, color = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 80 120"
      width={size}
      height={size * 1.5}
      fill={color}
      className={className}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none">
        {/* Main stem */}
        <path d="M40 100 C40 100, 40 10, 40 10" />
        {/* Branches */}
        <path d="M40 90 C40 90, 15 85, 15 85" />
        <path d="M40 90 C40 90, 65 85, 65 85" />
        <path d="M40 70 C40 70, 10 60, 10 60" />
        <path d="M40 70 C40 70, 70 60, 70 60" />
        <path d="M40 50 C40 50, 15 35, 15 35" />
        <path d="M40 50 C40 50, 65 35, 65 35" />
        <path d="M40 30 C40 30, 10 10, 10 10" />
        <path d="M40 30 C40 30, 70 10, 70 10" />
        {/* Needles */}
        <g strokeWidth="1.5" opacity="0.8">
          <path d="M25 88 L15 80" />
          <path d="M55 88 L65 80" />
          <path d="M30 68 L10 55" />
          <path d="M50 68 L70 55" />
          <path d="M25 38 L15 28" />
          <path d="M55 38 L65 28" />
          <path d="M30 18 L10 5" />
          <path d="M50 18 L70 5" />
        </g>
      </g>
    </svg>
  );
}

export function WarmHut({ className = '', size = 80, color = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 80 70"
      width={size}
      height={size * 0.875}
      fill={color}
      className={className}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Roof */}
        <path d="M10 40 L40 10 L70 40" />
        {/* House body */}
        <rect x="15" y="40" width="50" height="25" rx="2" />
        {/* Door */}
        <rect x="35" y="50" width="10" height="15" rx="1" />
        {/* Windows */}
        <rect x="20" y="45" width="10" height="10" rx="1" />
        <rect x="50" y="45" width="10" height="10" rx="1" />
        {/* Smoke */}
        <path d="M45 15 Q48 10 45 5 Q42 0 45 -5" opacity="0.6" />
        <path d="M48 18 Q52 12 48 6 Q44 0 48 -4" opacity="0.4" />
        {/* Snow on roof */}
        <path d="M12 38 Q25 35 40 38 Q55 35 68 38" strokeWidth="3" fill="none" opacity="0.8" />
      </g>
    </svg>
  );
}

export function GiftBox({ className = '', size = 64, color = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill={color}
      className={className}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Box */}
        <rect x="8" y="20" width="48" height="36" rx="3" />
        {/* Lid */}
        <path d="M6 22 L58 22" strokeWidth="3" />
        {/* Ribbon vertical */}
        <line x1="32" y1="20" x2="32" y2="56" />
        {/* Ribbon horizontal */}
        <line x1="8" y1="38" x2="56" y2="38" />
        {/* Bow */}
        <path d="M24 22 Q20 16 24 10 Q28 16 24 22" fill="currentColor" stroke="none" opacity="0.9" />
        <path d="M40 22 Q44 16 40 10 Q36 16 40 22" fill="currentColor" stroke="none" opacity="0.9" />
        <circle cx="32" cy="16" r="4" fill="currentColor" opacity="0.9" />
      </g>
    </svg>
  );
}

export function MittenPair({ className = '', size = 64, color = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 80 60"
      width={size}
      height={size * 0.75}
      fill={color}
      className={className}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Left mitten */}
        <path d="M15 45 Q15 25 35 25 Q38 25 38 20 Q38 15 33 15 Q28 15 28 20 Q28 25 30 25 Q45 25 45 45 Z" />
        <path d="M15 45 L30 55" />
        {/* Right mitten */}
        <path d="M65 45 Q65 25 45 25 Q42 25 42 20 Q42 15 47 15 Q52 15 52 20 Q52 25 50 25 Q35 25 35 45 Z" />
        <path d="M65 45 L50 55" />
        {/* Strings */}
        <path d="M30 55 Q40 60 50 55" strokeDasharray="4,4" opacity="0.6" />
        {/* Cuffs */}
        <path d="M18 42 Q25 40 32 42" strokeWidth="3" opacity="0.7" />
        <path d="M48 42 Q55 40 62 42" strokeWidth="3" opacity="0.7" />
      </g>
    </svg>
  );
}

export function Thermometer({ className = '', size = 64, color = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 40 80"
      width={size * 0.5}
      height={size}
      fill={color}
      className={className}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none">
        {/* Bulb */}
        <circle cx="20" cy="65" r="15" />
        {/* Tube */}
        <path d="M12 65 L12 15 Q12 10 20 10 Q28 10 28 15 L28 65" />
        {/* Mercury */}
        <path d="M16 62 L16 30 Q16 26 20 26 Q24 26 24 30 L24 62" fill="currentColor" opacity="0.8" stroke="none" />
        {/* Scale marks */}
        <g strokeWidth="1.5">
          <line x1="30" y1="55" x2="35" y2="55" />
          <line x1="30" y1="45" x2="35" y2="45" />
          <line x1="30" y1="35" x2="35" y2="35" />
          <line x1="30" y1="25" x2="35" y2="25" />
          <line x1="30" y1="18" x2="35" y2="18" strokeWidth="2" />
        </g>
      </g>
    </svg>
  );
}

export function WinterSun({ className = '', size = 64, color = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill={color}
      className={className}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none">
        <circle cx="32" cy="32" r="14" />
        <g>
          <line x1="32" y1="6" x2="32" y2="14" />
          <line x1="32" y1="50" x2="32" y2="58" />
          <line x1="6" y1="32" x2="14" y2="32" />
          <line x1="50" y1="32" x2="58" y2="32" />
          <line x1="12.7" y1="12.7" x2="18.9" y2="18.9" />
          <line x1="45.1" y1="45.1" x2="51.3" y2="51.3" />
          <line x1="12.7" y1="51.3" x2="18.9" y2="45.1" />
          <line x1="45.1" y1="18.9" x2="51.3" y2="12.7" />
        </g>
        {/* Snowflakes around sun */}
        <g strokeWidth="1" opacity="0.6">
          <circle cx="8" cy="8" r="1.5" />
          <circle cx="56" cy="8" r="1.5" />
          <circle cx="8" cy="56" r="1.5" />
          <circle cx="56" cy="56" r="1.5" />
        </g>
      </g>
    </svg>
  );
}

// Empty state illustration wrapper with consistent styling
export function EmptyStateIllustration({
  illustration,
  className = '',
  animate = true,
}) {
  return (
    <div
      className={`flex justify-center mb-6 ${animate ? 'animate-pulse-soft' : ''} ${className}`}
      aria-hidden="true"
    >
      <div className="text-textMuted/60">
        {illustration}
      </div>
    </div>
  );
}

// Small decorative accents for cards
export function CardAccent({ variant = 'pine', className = '', size = 24 }) {
  const icons = {
    pine: (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden="true">
        <path d="M12 2L11 5H8l-3 3 2 3L5 16l7-1 3 7 3-7 2-3-3-3h-3z" />
      </svg>
    ),
    snowflake: (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden="true">
        <path d="M12 2l1 5h5l-4 3 1 5-5-3-5 3 1-5-4-3 5-1z" />
      </svg>
    ),
    sun: (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="5" />
        <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.2" y1="4.2" x2="5.6" y2="5.6" />
          <line x1="18.4" y1="18.4" x2="19.8" y2="19.8" />
          <line x1="4.2" y1="19.8" x2="5.6" y2="18.4" />
          <line x1="18.4" y1="5.6" x2="19.8" y2="4.2" />
        </g>
      </svg>
    ),
    gift: (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden="true">
        <path d="M20 7H4v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" />
        <path d="M12 3v4M4 11h16" />
      </svg>
    ),
  };

  return <div className={`text-textMuted/40 ${className}`} aria-hidden="true">{icons[variant] || icons.pine}</div>;
}