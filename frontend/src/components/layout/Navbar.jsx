import { Package, MapPin, Users, Circle } from 'lucide-react';
import { Button } from '../ui/Button';
import { IdentityToggle } from './IdentityToggle';
import { Snowflake, PineBranch } from '../ui/WinterIllustrations';

const TABS = [
  { id: 'volunteer', label: 'Volunteer Feed', icon: Package },
  { id: 'hub', label: 'Drop-off Hub', icon: MapPin },
  { id: 'shelter', label: 'Shelter Board', icon: Users },
];

export function Navbar({ activeTab, onTabChange }) {
  return (
    <header className="sticky top-0 z-40 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80 border-b border-border relative overflow-hidden">
      {/* Subtle winter accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4 relative z-10">
          <div className="flex items-center gap-3 shrink-0 relative">
            {/* Winter accent behind logo */}
            <div className="absolute -top-1 -left-1 -bottom-1 -right-1 -rotate-12 opacity-10 pointer-events-none" aria-hidden="true">
              <PineBranch size={50} color="#047857" />
            </div>
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary-600 text-white relative z-10">
              <Package className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-heading font-semibold text-textPrimary">Blanket Run</h1>
              <div className="flex items-center gap-1.5 text-xs text-textSecondary">
                <Circle className="h-1.5 w-1.5 bg-available rounded-full animate-pulse" />
                <span>Live Sync</span>
              </div>
            </div>
          </div>
          <nav className="flex-1 flex justify-center" role="tablist" aria-label="Main views">
            <div className="flex items-center gap-1 bg-stone-100 rounded-lg p-1">
              {TABS.map(({ id, label, icon: Icon }) => (
                <Button
                  key={id}
                  variant={activeTab === id ? 'primary' : 'ghost'}
                  size="sm"
                  onClick={() => onTabChange(id)}
                  role="tab"
                  aria-selected={activeTab === id}
                  className="gap-2"
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{label}</span>
                </Button>
              ))}
            </div>
          </nav>
          <IdentityToggle />
        </div>
      </div>
    </header>
  );
}