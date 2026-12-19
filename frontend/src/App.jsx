import { useState, useEffect } from 'react';
import { IdentityProvider, useIdentity } from './hooks/useIdentity.jsx';
import { Navbar } from './components/layout/Navbar';
import { KPIStrip } from './components/layout/KPIStrip';
import { VolunteerFeed } from './components/volunteer/VolunteerFeed';
import { HubView } from './components/hub/HubView';
import { ShelterBoard } from './components/shelter/ShelterBoard';
import { useBundles } from './hooks/useBundles.jsx';
import { useShelters } from './hooks/useShelters.jsx';
import { ToastProvider } from './components/ui/Toast';
import { AtmosphericBackground, AtmosphericBackgroundCSS, NoiseOverlay, FloatingParticles } from './components/ui/AtmosphericBackground';

function AppContent() {
  const { identity } = useIdentity();
  const [activeTab, setActiveTab] = useState('volunteer');
  const { bundles } = useBundles(identity, 'all');
  const { shelters } = useShelters();
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const handler = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const views = {
    volunteer: <VolunteerFeed identity={identity} />,
    hub: <HubView identity={identity} />,
    shelter: <ShelterBoard identity={identity} />,
  };

  return (
    <div className="min-h-screen bg-canvas relative">
      {/* Atmospheric background layers */}
      <AtmosphericBackgroundCSS />
      <AtmosphericBackground reducedMotion={reducedMotion} />
      <NoiseOverlay opacity={0.02} />
      {!reducedMotion && <FloatingParticles count={15} />}
      
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="max-w-7xl mx-auto relative z-10">
        <KPIStrip bundles={bundles} shelters={shelters} />
        {views[activeTab]}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <IdentityProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </IdentityProvider>
  );
}