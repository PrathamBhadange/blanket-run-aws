import { Package, Truck, CheckCircle2, AlertTriangle, Users } from 'lucide-react';

const KPI_ITEMS = [
  { key: 'total', label: 'Total', icon: Package, color: 'text-primary-600', bg: 'bg-primary-50' },
  { key: 'available', label: 'Available', icon: Truck, color: 'text-available', bg: 'bg-availableBg' },
  { key: 'claimed', label: 'Active', icon: Users, color: 'text-claimed', bg: 'bg-claimedBg' },
  { key: 'delivered', label: 'Delivered', icon: CheckCircle2, color: 'text-delivered', bg: 'bg-deliveredBg' },
  { key: 'urgent', label: 'Urgent', icon: AlertTriangle, color: 'text-accent-600', bg: 'bg-accent-50' },
];

export function KPIStrip({ bundles = [], shelters = [] }) {
  const total = bundles.length;
  const available = bundles.filter(b => b.status === 'AVAILABLE').length;
  const claimed = bundles.filter(b => b.status === 'CLAIMED').length;
  const delivered = bundles.filter(b => b.status === 'DELIVERED').length;
  const urgent = shelters.filter(s => s.urgency === 'URGENT' && s.status === 'OPEN').length;

  const values = { total, available, claimed, delivered, urgent };

  return (
    <div className="bg-card border-b border-border px-4 sm:px-6 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 md:gap-4">
          {KPI_ITEMS.map(({ key, label, icon: Icon, color, bg }) => (
            <div
              key={key}
              className="flex items-center gap-2 p-2 sm:p-2.5 rounded-xl border border-border/50 hover:border-border transition-fast bg-stone-50/50"
            >
              <div className={`flex-shrink-0 p-2 rounded-lg ${bg}`}>
                <Icon className={`h-4 w-4 ${color}`} aria-hidden="true" />
              </div>
              <div className="hidden sm:block">
                <p className="text-[10px] font-medium text-textSecondary tracking-wide uppercase">{label}</p>
                <p className="text-lg sm:text-xl font-bold tabular-nums font-mono text-textPrimary leading-tight">
                  {values[key] ?? 0}
                </p>
              </div>
              <div className="sm:hidden">
                <p className="text-sm font-bold tabular-nums font-mono text-textPrimary">{values[key] ?? 0}</p>
              </div>
            </div>
          ))}
          <div className="flex-1 hidden md:flex" />
          <div className="flex items-center gap-4 text-xs text-textSecondary hidden sm:flex">
            <span className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-medium tabular-nums">{shelters.length}</span> shelters
            </span>
            <span className="flex items-center gap-1.5 text-accent-600">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-medium tabular-nums">{urgent}</span> urgent
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}