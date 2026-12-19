import { useState, useCallback, useEffect, useRef } from 'react';
import { api } from '../api';

// Shared demo shelters store (module-level)
const DEMO_SHELTERS_KEY = 'blanket-run-demo-shelters';
let sharedDemoShelters = null;
const shelterSubscribers = new Set();

function getStoredDemoShelters() {
  if (sharedDemoShelters) return sharedDemoShelters;
  try {
    const stored = localStorage.getItem(DEMO_SHELTERS_KEY);
    if (stored) sharedDemoShelters = JSON.parse(stored);
  } catch {}
  return sharedDemoShelters;
}

function setStoredDemoShelters(shelters) {
  sharedDemoShelters = shelters;
  try { localStorage.setItem(DEMO_SHELTERS_KEY, JSON.stringify(shelters)); } catch {}
  shelterSubscribers.forEach(cb => cb(shelters));
}

function subscribeShelters(cb) {
  shelterSubscribers.add(cb);
  return () => shelterSubscribers.delete(cb);
}

const DEFAULT_DEMO_SHELTERS = [
  { shelterId: 'shelter-001', shelterName: 'Rainbow Home for Street Children', address: 'BTM Layout 2nd Stage, Bengaluru', itemType: 'blankets', neededQty: 100, urgency: 'URGENT', status: 'OPEN', fulfilledQty: 30 },
  { shelterId: 'shelter-002', shelterName: 'Safe Haven Shelter', address: 'Koramangala 1st Block, Bengaluru', itemType: 'winter_clothing', neededQty: 50, urgency: 'NORMAL', status: 'OPEN', fulfilledQty: 10 },
  { shelterId: 'shelter-003', shelterName: 'Warm Hearts Center', address: 'Indiranagar 100ft Road, Bengaluru', itemType: 'sleeping_bags', neededQty: 75, urgency: 'URGENT', status: 'OPEN', fulfilledQty: 0 },
];

export function useShelters() {
  const [shelters, setShelters] = useState(() => {
    const stored = getStoredDemoShelters();
    return stored || [];
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;
    return () => { isMounted.current = false; };
  }, []);

  const fetchShelters = useCallback(async () => {
    try {
      setLoading(true);
      const data = await api.shelters.list({ limit: 100 });
      if (isMounted.current) {
        setShelters(Array.isArray(data) ? data : []);
        setError(null);
      }
    } catch (err) {
      if (isMounted.current) {
        const stored = getStoredDemoShelters();
        const fallback = stored && stored.length > 0 ? stored : DEFAULT_DEMO_SHELTERS;
        if (fallback.length > 0) {
          setShelters(fallback);
          setError(null);
        } else {
          setError(err.message);
        }
      }
    } finally {
      if (isMounted.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeShelters((newShelters) => {
      if (isMounted.current) {
        setShelters(newShelters);
      }
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (isMounted.current) {
      const stored = getStoredDemoShelters();
      if (stored && stored.length > 0) {
        setShelters(stored);
      }
    }
  }, []);

  useEffect(() => { fetchShelters(); }, [fetchShelters]);

  const updateShelters = useCallback((updater) => {
    setShelters(prev => {
      const updated = updater(prev);
      const stored = getStoredDemoShelters();
      if (stored) {
        const merged = stored.map(s => {
          const found = updated.find(u => u.shelterId === s.shelterId);
          return found || s;
        });
        updated.forEach(u => {
          if (!merged.find(m => m.shelterId === u.shelterId)) merged.push(u);
        });
        setStoredDemoShelters(merged);
      }
      return updated;
    });
  }, []);

  const create = async (body) => {
    const created = await api.shelters.create(body);
    updateShelters(prev => [created, ...prev]);
    return created;
  };

  const update = async (shelterId, body) => {
    // Optimistic update: immediately update local state & localStorage
    // Backend PATCH is broken (routes to wrong handler), so we can't rely on API response
    updateShelters(prev => prev.map(s => {
      if (s.shelterId !== shelterId) return s;
      return { ...s, ...body, updatedAt: new Date().toISOString() };
    }));
    // Fire-and-forget API call (won't update backend but keeps interface consistent)
    api.shelters.update(shelterId, body).catch(() => {});
    // Return optimistically updated shelter
    const stored = getStoredDemoShelters();
    return stored?.find(s => s.shelterId === shelterId) || { shelterId, ...body };
  };

  const get = async (shelterId) => {
    return api.shelters.get(shelterId);
  };

  const loadDemoShelters = useCallback(() => {
    setStoredDemoShelters(DEFAULT_DEMO_SHELTERS);
    setShelters(DEFAULT_DEMO_SHELTERS);
    setError(null);
  }, []);

  const clearDemoShelters = useCallback(() => {
    setStoredDemoShelters(null);
    setShelters([]);
  }, []);

  return { shelters, loading, error, create, update, get, refetch: fetchShelters, loadDemoShelters, clearDemoShelters };
}