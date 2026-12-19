import { MapPin, AlertTriangle, Loader2, Eye } from 'lucide-react';
import { StatusPill } from '../ui/StatusPill';
import { ProgressBar } from './ProgressBar';
import { Button } from '../ui/Button';
import { CardAccent } from '../ui/WinterIllustrations';

export function ShelterCard({ shelter, onUpdate, onView, loadingIds = new Set() }) {
  const isLoading = loadingIds.has(shelter.shelterId);
  const isUrgent = shelter.urgency === 'URGENT' && shelter.status === 'OPEN';

  return (
    <article 
      className={`bg-card border border-border rounded-xl p-5 transition-fast cursor-pointer relative overflow-hidden ${isUrgent ? 'border-accent-100 ring-1 ring-accent-100' : ''} hover:shadow-lg hover:-translate-y-0.5`}
      onClick={() => onView(shelter)}
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onView(shelter); } }}
      role="button"
      aria-label={`View details for ${shelter.shelterName}`}
    >
      {/* Subtle decorative accent for urgent shelters */}
      {isUrgent && (
        <div className="absolute top-3 right-3 pointer-events-none" aria-hidden="true">
          <CardAccent variant="pine" size={20} className="text-accent-500/30" />
        </div>
      )}
      <div className="flex items-start justify-between gap-4 mb-3 relative z-10">
        <div>
          <h3 className="font-semibold text-textPrimary">{shelter.shelterName}</h3>
          <p className="text-sm text-textSecondary mt-0.5 flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" /> {shelter.address}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <StatusPill status={shelter.urgency} size="sm" showDot />
          <StatusPill status={shelter.status} size="sm" />
        </div>
      </div>
      <ProgressBar fulfilled={shelter.fulfilledQty} needed={shelter.neededQty} />
      <div className="flex items-center gap-4 mt-4 text-sm text-textSecondary">
        <span className="flex items-center gap-1">
          <span className="font-medium tabular-nums">{shelter.neededQty}</span> needed
        </span>
        <span className="flex items-center gap-1 text-available">
          <span className="font-medium tabular-nums">{shelter.fulfilledQty}</span> fulfilled
        </span>
        <span className="capitalize">{(shelter.itemType || 'unknown').replace('_', ' ')}</span>
      </div>
      <div className="flex gap-2 mt-4 pt-4 border-t border-border">
        <Button
          variant="outline"
          size="sm"
          onClick={(e) => { e.stopPropagation(); onUpdate(shelter.shelterId, { fulfilledQty: Math.min(shelter.neededQty, shelter.fulfilledQty + 5) }); }}
          disabled={isLoading || shelter.status === 'FULFILLED'}
          loading={isLoading}
        >
          +5
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={(e) => { e.stopPropagation(); onUpdate(shelter.shelterId, { fulfilledQty: Math.max(0, shelter.fulfilledQty - 5) }); }}
          disabled={isLoading || shelter.fulfilledQty === 0}
          loading={isLoading}
        >
          −5
        </Button>
        <Button
          variant="accent"
          size="sm"
          onClick={(e) => { e.stopPropagation(); onUpdate(shelter.shelterId, { urgency: shelter.urgency === 'URGENT' ? 'NORMAL' : 'URGENT' }); }}
          disabled={isLoading}
          loading={isLoading}
        >
          {shelter.urgency === 'URGENT' ? 'Mark Normal' : 'Mark Urgent'}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={(e) => { e.stopPropagation(); onView(); }}
          className="ml-auto"
        >
          <Eye className="h-4 w-4" />
        </Button>
      </div>
    </article>
  );
}