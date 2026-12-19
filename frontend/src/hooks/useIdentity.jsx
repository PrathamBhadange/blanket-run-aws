import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const IdentityContext = createContext(null);

const IDENTITY_KEY = 'blanket-run-identity';
const IDENTITIES = ['volunteer-a', 'volunteer-b'];
const IDENTITY_LABELS = { 'volunteer-a': 'Volunteer A', 'volunteer-b': 'Volunteer B' };

export function IdentityProvider({ children }) {
  const [identity, setIdentity] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(IDENTITY_KEY) || 'volunteer-a';
    }
    return 'volunteer-a';
  });

  useEffect(() => {
    localStorage.setItem(IDENTITY_KEY, identity);
  }, [identity]);

  const toggleIdentity = useCallback(() => {
    setIdentity(prev => prev === 'volunteer-a' ? 'volunteer-b' : 'volunteer-a');
  }, []);

  const label = IDENTITY_LABELS[identity];

  const value = { identity, label, toggleIdentity, identities: IDENTITIES, labels: IDENTITY_LABELS };
  return <IdentityContext.Provider value={value}>{children}</IdentityContext.Provider>;
}

export function useIdentity() {
  const ctx = useContext(IdentityContext);
  if (!ctx) throw new Error('useIdentity must be used within IdentityProvider');
  return ctx;
}