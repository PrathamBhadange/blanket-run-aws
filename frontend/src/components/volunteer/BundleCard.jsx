import { MapPin, Truck, Clock, User, RotateCcw, CheckCircle2 } from 'lucide-react';
import { StatusPill } from '../ui/StatusPill';
import { Button } from '../ui/Button';
import { CardAccent } from '../ui/WinterIllustrations';

function getClaimedBundleIds(identity) {
  try {
    return JSON.parse(localStorage.getItem(`blanket-run-claimed-bundles-${identity}`) || '[]');
  } catch {
    return [];
  }
}

function getStatusAccent(status) {
  switch (status) {
    case 'AVAILABLE': return 'gift';
    case 'CLAIMED': return 'pine';
    case 'DELIVERED': return 'snowflake';
    default: return 'pine';
  }
}

export function BundleCard({ bundle, identity, onClaim, onDeliver, onRelease, loadingIds = new Set() }) {
  const claimedIds = getClaimedBundleIds(identity);
  const isMine = claimedIds.includes(bundle.bundleId);
  const isLoading = loadingIds.has(bundle.bundleId);
  const isClaimed = bundle.status === 'CLAIMED';
  const isDelivered = bundle.status === 'DELIVERED';

  const formatTime = (iso) => iso ? new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—';

  const renderAction = () => {
    if (bundle.status === 'AVAILABLE') {
      return (
        <Button onClick={() => onClaim(bundle.bundleId)} disabled={isLoading} loading={isLoading} className="w-full">
          Claim Pickup
        </Button>
      );
    }
    if (isClaimed && isMine) {
      return (
        <div className="flex flex-col sm:flex-row gap-2 w-full">
          <Button variant="success" onClick={() => onDeliver(bundle.bundleId)} loading={isLoading} className="w-full sm:flex-1">
            <CheckCircle2 className="h-4 w-4" /> Mark Delivered
          </Button>
          <Button variant="outline" onClick={() => onRelease(bundle.bundleId)} loading={isLoading} className="w-full sm:flex-1">
            <RotateCcw className="h-4 w-4" /> Release
          </Button>
        </div>
      );
    }
    if (isClaimed && !isMine) {
      const claimant = bundle.claimedBy || 'Unknown';
      const displayName = claimant.startsWith('volunteer-') 
        ? claimant.replace('volunteer-', 'Volunteer ') 
        : claimant.startsWith('shelter-')
        ? claimant.replace('shelter-', 'Shelter ') 
        : claimant;
      return (
        <Button variant="ghost" disabled className="text-textSecondary w-full">
          Claimed by {displayName}
        </Button>
      );
    }
    if (isDelivered) {
      return <Button variant="ghost" disabled className="w-full">Delivered</Button>;
    }
    return null;
  };

  const renderStatusMeta = () => {
    if (isClaimed && bundle.claimedAt) {
      return (
        <div className="flex items-center gap-1 text-claimed">
          <Clock className="h-3 w-3" />
          <span>Claimed {formatTime(bundle.claimedAt)}</span>
        </div>
      );
    }
    if (isClaimed && bundle.claimExpiresAt) {
      return (
        <div className="flex items-center gap-1 text-claimed">
          <Clock className="h-3 w-3" />
          <span>Expires {formatTime(bundle.claimExpiresAt)}</span>
        </div>
      );
    }
    if (isDelivered && bundle.deliveredAt) {
      return (
        <div className="flex items-center gap-1 text-delivered">
          <CheckCircle2 className="h-3 w-3" />
          <span>Delivered {formatTime(bundle.deliveredAt)}</span>
        </div>
      );
    }
    return null;
  };

  return (
    <article data-bundle-id={bundle.bundleId} className="bg-card border border-border rounded-xl hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 overflow-hidden flex flex-col relative">
      {/* Subtle status-based decorative accent */}
      <div className="absolute top-3 right-3 pointer-events-none" aria-hidden="true">
        <CardAccent variant={getStatusAccent(bundle.status)} size={20} className="opacity-30" />
      </div>
      <div className="p-5 flex-1 flex flex-col relative z-10">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-2">
              <span className="font-mono text-sm text-textSecondary">{bundle.bundleId}</span>
              <StatusPill status={bundle.status} size="sm" showDot />
            </div>
            <div className="flex items-center gap-3 text-sm text-textSecondary mb-2 flex-wrap">
              <span className="font-medium tabular-nums">{bundle.quantity}×</span>
              <span className="capitalize truncate max-w-[200px] sm:max-w-none">{bundle.itemType.replace('_', ' ')}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-textSecondary mb-2">
              <MapPin className="h-4 w-4 shrink-0" />
              <span className="truncate">{bundle.hubName}</span>
            </div>
            <div className="text-xs text-textSecondary truncate">{bundle.hubAddress}</div>
            {bundle.targetShelterId && (
              <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 bg-stone-100 rounded text-xs text-textSecondary">
                <User className="h-3 w-3" />
                Target: {bundle.targetShelterId.replace('shelter-', 'Shelter ')}
              </div>
            )}
          </div>
          <div className="flex flex-col items-end gap-1.5 shrink-0 min-w-[120px]">
            {renderStatusMeta()}
          </div>
        </div>
      </div>
      {(isClaimed || bundle.status === 'AVAILABLE' || isDelivered) && (
        <div className="px-5 py-3 border-t border-border bg-stone-50/50 mt-auto">
          {renderAction()}
        </div>
      )}
    </article>
  );
}