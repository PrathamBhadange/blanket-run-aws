import { useState, useCallback } from 'react';
import { Package, Loader2, Plus } from 'lucide-react';
import { BundleForm } from './BundleForm';
import { BundleModal } from './BundleModal';
import { InventoryTable } from './InventoryTable';
import { Button } from '../ui/Button';
import { useBundles } from '../../hooks/useBundles.jsx';
import { useShelters } from '../../hooks/useShelters.jsx';

export function HubView({ identity }) {
  const [creating, setCreating] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const { bundles, loading: bundlesLoading, create, refetch: refetchBundles } = useBundles(identity, 'all');
  const { shelters, loading: sheltersLoading } = useShelters();

  const handleCreate = useCallback(async (formData) => {
    setCreating(true);
    try {
      await create({
        itemType: formData.itemType,
        quantity: Number(formData.quantity),
        hubName: formData.hubName,
        hubAddress: formData.hubAddress,
      });
    } finally {
      setCreating(false);
    }
  }, [create]);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-textPrimary">Drop-off Hub</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={refetchBundles} disabled={bundlesLoading}>
            <Loader2 className="h-4 w-4" /> Refresh
          </Button>
          <Button onClick={() => setModalOpen(true)}>
            <Plus className="h-4 w-4" /> Create Bundle
          </Button>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <BundleForm
            onSubmit={handleCreate}
            shelters={shelters}
            loading={creating || sheltersLoading}
          />
        </div>
        <div className="lg:col-span-2 bg-card border border-border rounded-xl">
          <div className="p-5 border-b border-border">
            <h3 className="font-medium text-textPrimary">Live Inventory</h3>
          </div>
          <div className="p-5">
            <InventoryTable bundles={bundles} loading={bundlesLoading} />
          </div>
        </div>
      </div>
      <BundleModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreate}
        shelters={shelters}
        loading={creating || sheltersLoading}
      />
    </div>
  );
}