import { useIdentity } from '../../hooks/useIdentity.jsx';
import { Button } from '../ui/Button';
import { Users } from 'lucide-react';

export function IdentityToggle() {
  const { identity, label, toggleIdentity } = useIdentity();
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleIdentity}
      className="gap-2"
      aria-label={`Current: ${label}. Click to switch.`}
    >
      <Users className="h-4 w-4" />
      <span>{label}</span>
    </Button>
  );
}