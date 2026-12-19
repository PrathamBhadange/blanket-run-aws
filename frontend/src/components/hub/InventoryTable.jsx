import { StatusPill } from '../ui/StatusPill';
import { TableRowSkeleton } from '../ui/Skeleton';
import { GiftBox, EmptyStateIllustration } from '../ui/WinterIllustrations';

export function InventoryTable({ bundles, loading }) {
  if (loading && bundles.length === 0) {
    return (
      <div className="overflow-x-auto">
        <table className="w-full" role="table">
          <thead>
            <tr className="text-left text-xs font-medium text-textSecondary uppercase tracking-wider bg-stone-50">
              <th className="px-4 py-3">Bundle ID</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Qty</th>
              <th className="px-4 py-3">Hub</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Claimed By</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 5 }).map((_, i) => <TableRowSkeleton key={i} columns={6} />)}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full" role="table">
        <thead>
          <tr className="text-left text-xs font-medium text-textSecondary uppercase tracking-wider bg-stone-50 border-b border-border">
            <th className="px-4 py-3">Bundle ID</th>
            <th className="px-4 py-3">Type</th>
            <th className="px-4 py-3 tabular-nums">Qty</th>
            <th className="px-4 py-3">Hub</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Claimed By</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {bundles.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-4 py-12 text-center">
                <EmptyStateIllustration
                  illustration={<GiftBox size={56} color="#64748B" />}
                  animate={false}
                />
                <p className="text-textSecondary mt-2">No bundles logged yet</p>
              </td>
            </tr>
          ) : (
            bundles.map(bundle => (
              <tr key={bundle.bundleId} className="hover:bg-stone-50 transition-fast">
                <td className="px-4 py-3 font-mono text-sm text-textSecondary">{bundle.bundleId}</td>
                <td className="px-4 py-3 text-sm capitalize">{bundle.itemType.replace('_', ' ')}</td>
                <td className="px-4 py-3 tabular-nums font-medium">{bundle.quantity}</td>
                <td className="px-4 py-3 text-sm truncate max-w-xs">{bundle.hubName}</td>
                <td className="px-4 py-3"><StatusPill status={bundle.status} size="sm" showDot /></td>
                <td className="px-4 py-3 text-sm text-textSecondary">
                  {bundle.claimedBy ? bundle.claimedBy.replace('volunteer-', 'Volunteer ') : '—'}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}