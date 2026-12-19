import { useState, useCallback } from 'react';
import { Package, Loader2, Download, RefreshCw } from 'lucide-react';
import { FilterPills } from './FilterPills';
import { BundleCard } from './BundleCard';
import { ConflictBanner } from './ConflictBanner';
import { BundleCardSkeleton } from '../ui/Skeleton';
import { Button } from '../ui/Button';
import { useBundles } from '../../hooks/useBundles.jsx';
import { GiftBox, Snowflake, EmptyStateIllustration } from '../ui/WinterIllustrations';

export function VolunteerFeed({ identity }) {
  const [filter, setFilter] = useState('all');
  const [loadingIds, setLoadingIds] = useState(new Set());
  const { bundles, loading, error, conflictMsg, dismissConflict, claim, deliver, release, refetch, loadDemoBundles } = useBundles(identity, filter);

  const handleClaim = useCallback(async (id) => {
    setLoadingIds(prev => new Set(prev).add(id));
    try { await claim(id); } finally { setLoadingIds(prev => { const n = new Set(prev); n.delete(id); return n; }); }
  }, [claim]);

  const handleDeliver = useCallback(async (id) => {
    setLoadingIds(prev => new Set(prev).add(id));
    try { await deliver(id); } finally { setLoadingIds(prev => { const n = new Set(prev); n.delete(id); return n; }); }
  }, [deliver]);

  const handleRelease = useCallback(async (id) => {
    setLoadingIds(prev => new Set(prev).add(id));
    try { await release(id); } finally { setLoadingIds(prev => { const n = new Set(prev); n.delete(id); return n; }); }
  }, [release]);

  if (loading && bundles.length === 0) {
    return (
      <div className="px-4 sm:px-6 lg:px-8 py-8 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-textPrimary">Volunteer Feed</h2>
          <Button variant="outline" size="sm" onClick={refetch} disabled={loading}>
            <Loader2 className="h-4 w-4 animate-spin" />
          </Button>
        </div>
        <ConflictBanner message={conflictMsg} onDismiss={dismissConflict} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => <BundleCardSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="text-lg font-semibold text-textPrimary">Volunteer Feed</h2>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={refetch} disabled={loading}>
            <RefreshCw className="h-4 w-4" /> Refresh
          </Button>
        </div>
      </div>
      <ConflictBanner message={conflictMsg} onDismiss={dismissConflict} />
      <FilterPills active={filter} onChange={setFilter} />
      {error && (
        <div className="p-4 bg-urgentBg border border-urgent/30 rounded-lg text-sm text-urgent" role="alert">
          Failed to load bundles: {error}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {bundles.length === 0 ? (
          <div className="col-span-full">
            <div className="bg-card border border-border rounded-2xl p-8 sm:p-12 text-center">
              <EmptyStateIllustration
                illustration={
                  filter === 'my-claims' ? (
                    <Snowflake size={72} color="#64748B" />
                  ) : filter === 'available' ? (
                    <GiftBox size={72} color="#047857" />
                  ) : (
                    <Snowflake size={72} color="#64748B" />
                  )
                }
              />
              <h3 className="text-lg font-semibold text-textPrimary mb-2">No bundles available</h3>
              <p className="text-textSecondary mb-6 max-w-md mx-auto">
                {filter === 'available'
                  ? 'All bundles are currently claimed by other volunteers. Check back soon or switch to "All" to see claimed bundles.'
                  : filter === 'my-claims'
                  ? 'You haven\'t claimed any bundles yet. Browse available bundles and claim one to get started.'
                  : 'No bundles match your current filter. Try adjusting your filter or check back later.'}
              </p>
              <div className="flex items-center justify-center gap-3 mt-6">
                <Button
                  onClick={loadDemoBundles}
                  className="gap-2"
                  aria-label="Load demo bundles for testing"
                >
                  <Download className="h-4 w-4" />
                  Load Demo Bundles
                </Button>
                <Button variant="outline" onClick={() => setFilter('all')}>
                  <RefreshCw className="h-4 w-4" />
                  Show All Bundles
                </Button>
              </div>
              <p className="text-xs text-textMuted mt-4">
                Demo bundles simulate real winter relief inventory for testing claim/deliver workflows.
              </p>
            </div>
          </div>
        ) : (
          bundles.map(bundle => (
            <BundleCard
              key={bundle.bundleId}
              bundle={bundle}
              identity={identity}
              onClaim={handleClaim}
              onDeliver={handleDeliver}
              onRelease={handleRelease}
              loadingIds={loadingIds}
            />
          ))
        )}
      </div>
    </div>
  );
}