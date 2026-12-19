import { useState, useCallback, useEffect, useRef } from 'react';
import { api } from '../api';
import { useToast } from '../components/ui/Toast';

function getClaimedBundlesKey(identity) {
  return `blanket-run-claimed-bundles-${identity}`;
}

function getClaimedBundleIds(identity) {
  try {
    return JSON.parse(localStorage.getItem(getClaimedBundlesKey(identity)) || '[]');
  } catch {
    return [];
  }
}

function addClaimedBundleId(identity, bundleId) {
  try {
    const ids = getClaimedBundleIds(identity);
    if (!ids.includes(bundleId)) {
      localStorage.setItem(getClaimedBundlesKey(identity), JSON.stringify([...ids, bundleId]));
    }
  } catch (e) {
    console.error('addClaimedBundleId error:', e);
  }
}

function removeClaimedBundleId(identity, bundleId) {
  const ids = getClaimedBundleIds(identity).filter(id => id !== bundleId);
  localStorage.setItem(getClaimedBundlesKey(identity), JSON.stringify(ids));
}

export function useBundles(identity, filter = 'all') {
  const [bundles, setBundles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [conflictMsg, setConflictMsg] = useState(null);
  const isMounted = useRef(true);
  const abortController = useRef(null);
  const { toast } = useToast();

  useEffect(() => {
    isMounted.current = true;
    return () => { isMounted.current = false; };
  }, []);

  const fetchBundles = useCallback(async () => {
    if (abortController.current) {
      abortController.current.abort();
    }
    const controller = new AbortController();
    abortController.current = controller;

    try {
      setLoading(true);
      const params = { limit: 100 };
      if (filter === 'available') params.status = 'AVAILABLE';
      if (filter === 'my-claims') params.status = 'CLAIMED';
      if (filter === 'delivered') params.status = 'DELIVERED';
      const data = await api.bundles.list(params, { signal: controller.signal });
      if (isMounted.current && !controller.signal.aborted) {
        let result = Array.isArray(data) ? data : [];
        if (filter === 'my-claims') {
          const claimedIds = getClaimedBundleIds(identity);
          result = result.filter(b => claimedIds.includes(b.bundleId));
        }
        setBundles(result);
        setError(null);
      }
    } catch (err) {
      if (isMounted.current && !controller.signal.aborted && err.name !== 'AbortError') {
        setError(err.message);
      }
    } finally {
      if (isMounted.current && !controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, [identity, filter]);

  useEffect(() => { fetchBundles(); }, [identity, filter]);

  useEffect(() => {
    return () => {
      if (abortController.current) {
        abortController.current.abort();
      }
    };
  }, []);

  const updateBundles = useCallback((updater) => {
    setBundles(prev => updater(prev));
  }, []);

  const claim = async (bundleId) => {
    setConflictMsg(null);
    const bundle = bundles.find(b => b.bundleId === bundleId);
    let shelterId = bundle?.targetShelterId;
    
    if (!shelterId && bundle?.itemType) {
      try {
        const sheltersData = await api.shelters.list({ limit: 100 });
        const shelters = Array.isArray(sheltersData) ? sheltersData : [];
        
        // First try exact itemType match
        let matchingShelter = shelters.find(s => 
          s.itemType === bundle.itemType && 
          (s.status === 'OPEN' || s.urgency === 'URGENT')
        );
        
        // Fallback to any OPEN shelter
        if (!matchingShelter) {
          matchingShelter = shelters.find(s => s.status === 'OPEN' || s.urgency === 'URGENT');
        }
        
        shelterId = matchingShelter?.shelterId;
      } catch (e) {
        console.warn('Could not fetch shelters for auto-assign:', e);
      }
    }
    
    if (!shelterId) {
      toast({ title: 'Claim Failed', description: 'No target shelter found for this bundle', variant: 'error' });
      throw new Error('No target shelter');
    }
    
    try {
      const updated = await api.bundles.claim(bundleId, { shelterId });
      updateBundles(prev => prev.map(b => b.bundleId === bundleId ? updated : b));
      addClaimedBundleId(identity, bundleId);
      toast({ title: 'Bundle Claimed', description: `${bundleId} assigned to ${shelterId}`, variant: 'success' });
      return updated;
    } catch (err) {
      if (err.status === 409) {
        setConflictMsg(err.data?.error || 'Just claimed by another volunteer — inventory refreshed');
        await fetchBundles();
        toast({ title: 'Conflict', description: 'Bundle was just claimed by another volunteer', variant: 'error' });
        throw err;
      }
      toast({ title: 'Claim Failed', description: err.message, variant: 'error' });
      throw err;
    }
  };

  const deliver = async (bundleId) => {
    const bundle = bundles.find(b => b.bundleId === bundleId);
    const shelterId = bundle?.targetShelterId;
    try {
      const updated = await api.bundles.deliver(bundleId, { shelterId });
      updateBundles(prev => prev.map(b => b.bundleId === bundleId ? updated : b));
      toast({ title: 'Delivered', description: `${bundleId} marked as delivered`, variant: 'success' });
      return updated;
    } catch (err) {
      await fetchBundles();
      toast({ title: 'Deliver Failed', description: err.message, variant: 'error' });
      throw err;
    }
  };

  const release = async (bundleId) => {
    try {
      const updated = await api.bundles.release(bundleId, { shelterId: identity });
      updateBundles(prev => prev.map(b => b.bundleId === bundleId ? updated : b));
      await fetchBundles();
      removeClaimedBundleId(identity, bundleId);
      toast({ title: 'Released', description: `${bundleId} returned to available`, variant: 'success' });
      return updated;
    } catch (err) {
      await fetchBundles();
      toast({ title: 'Release Failed', description: err.message, variant: 'error' });
      throw err;
    }
  };

  const create = async (body) => {
    const created = await api.bundles.create(body);
    updateBundles(prev => [created, ...prev]);
    return created;
  };

  const loadDemoBundles = useCallback(async () => {
    await fetchBundles();
  }, [fetchBundles]);

  const dismissConflict = useCallback(() => setConflictMsg(null), []);

  return { bundles, loading, error, conflictMsg, dismissConflict, claim, deliver, release, create, refetch: fetchBundles, loadDemoBundles };
}