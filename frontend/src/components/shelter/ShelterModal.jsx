import { useState, useEffect } from 'react';
import { MapPin, AlertTriangle, Package, CheckCircle2, Loader2 } from 'lucide-react';
import { StatusPill } from '../ui/StatusPill';
import { ProgressBar } from './ProgressBar';
import { Modal } from '../ui/Modal';
import { api } from '../../api';

export function ShelterModal({ isOpen, onClose, shelter, identity }) {
  const [bundles, setBundles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen && shelter) {
      fetchBundles();
    }
  }, [isOpen, shelter]);

  const fetchBundles = async () => {
    if (!shelter) return;
    setLoading(true);
    try {
      const data = await api.bundles.list({ limit: 100 });
      const allBundles = Array.isArray(data) ? data : [];
      const filtered = allBundles.filter(b => b.targetShelterId === shelter.shelterId);
      setBundles(filtered);
      setError(null);
    } catch (err) {
      console.error('fetchBundles error:', err);
      setError(err?.message || String(err) || 'Failed to load bundles');
    } finally {
      setLoading(false);
    }
  };

  if (!shelter) return null;

  const isUrgent = shelter.urgency === 'URGENT' && shelter.status === 'OPEN';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={shelter.shelterName} size="lg">
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-textSecondary flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" /> {shelter.address}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <StatusPill status={shelter.urgency} size="sm" showDot />
            <StatusPill status={shelter.status} size="sm" />
          </div>
        </div>

        <ProgressBar fulfilled={shelter.fulfilledQty} needed={shelter.neededQty} showPercent />

        <div className="grid gap-3 sm:grid-cols-3 text-sm text-textSecondary">
          <div className="flex items-center gap-2 p-3 bg-stone-50 rounded-lg">
            <Package className="h-4 w-4 text-primary-600" />
            <div>
              <p className="text-xs text-textSecondary">Needed</p>
              <p className="font-bold tabular-nums text-textPrimary">{shelter.neededQty}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-3 bg-stone-50 rounded-lg">
            <CheckCircle2 className="h-4 w-4 text-available" />
            <div>
              <p className="text-xs text-textSecondary">Fulfilled</p>
              <p className="font-bold tabular-nums text-available">{shelter.fulfilledQty}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-3 bg-stone-50 rounded-lg">
            <AlertTriangle className="h-4 w-4 text-accent-600" />
            <div>
              <p className="text-xs text-textSecondary">Remaining</p>
              <p className="font-bold tabular-nums text-textPrimary">{shelter.neededQty - shelter.fulfilledQty}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 text-sm text-textSecondary">
          <span className="flex items-center gap-1 capitalize">{(shelter.itemType || 'unknown').replace('_', ' ')}</span>
          {isUrgent && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-accent-50 text-accent-700 rounded text-xs font-medium">
              <AlertTriangle className="h-3 w-3" /> URGENT
            </span>
          )}
        </div>

        <div className="border-t border-border pt-4">
          <h4 className="font-medium text-textPrimary mb-3">Associated Bundles</h4>
          {loading ? (
            <div className="space-y-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-20 bg-stone-100/50 rounded-lg animate-pulse" />
              ))}
            </div>
          ) : error ? (
            <div className="p-4 bg-urgentBg border border-urgent/30 rounded-lg text-sm text-urgent">
              Failed to load bundles: {error}
            </div>
          ) : bundles.length === 0 ? (
            <div className="text-center py-8 text-textSecondary">
              <Package className="h-12 w-12 mx-auto mb-3 text-stone-300" />
              <p>No bundles assigned to this shelter yet</p>
              <p className="text-xs mt-1">Bundles appear here when claimed with this shelter as target</p>
            </div>
          ) : (
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {bundles.map(bundle => (
                <div key={bundle.bundleId} className="flex items-center justify-between p-3 bg-stone-50 rounded-lg border border-border">
                  <div className="flex items-center gap-3">
                    <StatusPill status={bundle.status} size="sm" showDot />
                    <div>
                      <p className="font-medium text-textPrimary">{bundle.bundleId}</p>
                      <p className="text-xs text-textSecondary">
                        {bundle.quantity}× {(bundle.itemType || 'unknown').replace('_', ' ')} from {bundle.hubName}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-mono tabular-nums text-textSecondary">
                    {bundle.status === 'DELIVERED' ? 'Delivered' : bundle.status === 'CLAIMED' ? 'In Transit' : 'Available'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}