import { Button } from '../ui/Button';

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'available', label: 'Available' },
  { value: 'my-claims', label: 'My Claims' },
  { value: 'delivered', label: 'Delivered' },
];

export function FilterPills({ active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter bundles">
      {FILTERS.map(({ value, label }) => (
        <Button
          key={value}
          variant={active === value ? 'primary' : 'outline'}
          size="sm"
          onClick={() => onChange(value)}
          aria-pressed={active === value}
        >
          {label}
        </Button>
      ))}
    </div>
  );
}