import { useState, useCallback } from 'react';
import { Plus, Loader2, AlertTriangle } from 'lucide-react';
import { ShelterCard } from './ShelterCard';
import { ShelterForm } from './ShelterForm';
import { ShelterModal } from './ShelterModal';
import { ShelterCardSkeleton } from '../ui/Skeleton';
import { Button } from '../ui/Button';
import { useShelters } from '../../hooks/useShelters.jsx';
import { WarmHut, EmptyStateIllustration } from '../ui/WinterIllustrations';

export function ShelterBoard({ identity }) {
  const [newShelterOpen, setNewShelterOpen] = useState(false);
  const [editingShelter, setEditingShelter] = useState(null);
  const [viewingShelter, setViewingShelter] = useState(null);
  const [loadingIds, setLoadingIds] = useState(new Set());
  const { shelters, loading, error, create, update, refetch } = useShelters();

  const handleCreate = useCallback(async (formData) => {
    await create({
      shelterName: formData.shelterName,
      address: formData.address,
      itemType: formData.itemType,
      neededQty: Number(formData.neededQty),
      urgency: formData.urgency,
    });
  }, [create]);

  const handleUpdate = useCallback(async (shelterId, patch) => {
    setLoadingIds(prev => new Set(prev).add(shelterId));
    try {
      await update(shelterId, patch);
    } finally {
      setLoadingIds(prev => { const n = new Set(prev); n.delete(shelterId); return n; });
    }
  }, [update]);

  const handleView = (shelter) => setViewingShelter(shelter);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-lg font-semibold text-textPrimary">Shelter Board</h2>
          <p className="text-sm text-textSecondary">Track urgent winter needs across shelters</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={refetch} disabled={loading}>
            <Loader2 className="h-4 w-4" /> Refresh
          </Button>
          <Button onClick={() => setNewShelterOpen(true)}>
            <Plus className="h-4 w-4" /> New Request
          </Button>
        </div>
      </div>
      {error && (
        <div className="p-4 bg-urgentBg border border-urgent/30 rounded-lg text-sm text-urgent" role="alert">
          Failed to load shelters: {error}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {loading && shelters.length === 0 ? (
          Array.from({ length: 6 }).map((_, i) => <ShelterCardSkeleton key={i} />)
        ) : shelters.length === 0 ? (
          <div className="col-span-full">
            <div className="bg-card border border-border rounded-2xl p-8 sm:p-12 text-center">
              <EmptyStateIllustration
                illustration={<WarmHut size={80} color="#EA580C" />}
              />
              <h3 className="text-lg font-semibold text-textPrimary mb-2">No shelter requests yet</h3>
              <p className="text-textSecondary mb-6 max-w-md mx-auto">
                Create the first shelter request to start tracking urgent winter needs.
              </p>
              <Button onClick={() => setNewShelterOpen(true)} className="gap-2">
                <Plus className="h-4 w-4" />
                Create Request
              </Button>
            </div>
          </div>
        ) : (
          shelters.map(shelter => (
            <ShelterCard
              key={shelter.shelterId}
              shelter={shelter}
              onUpdate={handleUpdate}
              onView={handleView}
              loadingIds={loadingIds}
            />
          ))
        )}
      </div>
      <ShelterForm
        isOpen={newShelterOpen}
        onClose={() => setNewShelterOpen(false)}
        onSubmit={handleCreate}
        loading={loading}
      />
      <ShelterForm
        isOpen={!!editingShelter}
        onClose={() => setEditingShelter(null)}
        onSubmit={(data) => handleUpdate(editingShelter.shelterId, {
          shelterName: data.shelterName,
          address: data.address,
          itemType: data.itemType,
          neededQty: Number(data.neededQty),
          urgency: data.urgency,
        })}
        initialData={editingShelter}
        loading={loading}
      />
      <ShelterModal
        isOpen={!!viewingShelter}
        onClose={() => setViewingShelter(null)}
        shelter={viewingShelter}
        identity={identity}
      />
    </div>
  );
}