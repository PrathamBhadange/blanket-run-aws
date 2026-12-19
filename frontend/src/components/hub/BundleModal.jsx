import { useState, useCallback, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

const ITEM_TYPES = [
  { value: 'blankets', label: 'Blankets' },
  { value: 'winter_clothing', label: 'Winter Clothing' },
  { value: 'sleeping_bags', label: 'Sleeping Bags' },
  { value: 'thermal_kits', label: 'Thermal Kits' },
];

export function BundleModal({ isOpen, onClose, onSubmit, shelters = [], loading }) {
  const [form, setForm] = useState({ itemType: '', quantity: '', hubName: '', hubAddress: '', targetShelterId: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isOpen) {
      setForm({ itemType: '', quantity: '', hubName: '', hubAddress: '', targetShelterId: '' });
      setErrors({});
    }
  }, [isOpen]);

  const validate = useCallback(() => {
    const newErrors = {};
    if (!form.itemType) newErrors.itemType = 'Required';
    if (!form.quantity || Number(form.quantity) <= 0) newErrors.quantity = 'Must be > 0';
    if (!form.hubName.trim()) newErrors.hubName = 'Required';
    if (!form.hubAddress.trim()) newErrors.hubAddress = 'Required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [form]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(form);
      onClose();
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New Bundle" size="md">
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label="Item Type"
            name="itemType"
            value={form.itemType}
            onChange={handleChange}
            error={errors.itemType}
            options={ITEM_TYPES}
            placeholder="Select type"
          />
          <Input
            label="Quantity"
            name="quantity"
            type="number"
            min="1"
            value={form.quantity}
            onChange={handleChange}
            error={errors.quantity}
            placeholder="50"
          />
        </div>
        <Input
          label="Hub Name"
          name="hubName"
          value={form.hubName}
          onChange={handleChange}
          error={errors.hubName}
          placeholder="Koramangala Community Center"
        />
        <Input
          label="Hub Address"
          name="hubAddress"
          value={form.hubAddress}
          onChange={handleChange}
          error={errors.hubAddress}
          placeholder="1st Block, Koramangala, Bengaluru"
        />
        <Select
          label="Target Shelter (Optional)"
          name="targetShelterId"
          value={form.targetShelterId}
          onChange={handleChange}
          options={shelters.map(s => ({ value: s.shelterId, label: `${s.shelterName} (${s.itemType})` }))}
          placeholder="Auto-assign on claim"
        />
        <div className="flex gap-3 pt-2">
          <Button variant="secondary" type="button" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" className="flex-1" loading={loading}>
            <Loader2 className="h-4 w-4" /> Create Bundle
          </Button>
        </div>
      </form>
    </Modal>
  );
}