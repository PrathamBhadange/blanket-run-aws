import { useState, useCallback, useEffect } from 'react';
import { Loader2, X } from 'lucide-react';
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

export function ShelterForm({ isOpen, onClose, onSubmit, initialData, shelters = [], loading }) {
  const [form, setForm] = useState({
    shelterName: '',
    address: '',
    itemType: '',
    neededQty: '',
    urgency: 'NORMAL',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({
        shelterName: initialData.shelterName || '',
        address: initialData.address || '',
        itemType: initialData.itemType || '',
        neededQty: initialData.neededQty || '',
        urgency: initialData.urgency || 'NORMAL',
      });
    } else {
      setForm({ shelterName: '', address: '', itemType: '', neededQty: '', urgency: 'NORMAL' });
    }
    setErrors({});
  }, [initialData, isOpen]);

  const validate = useCallback(() => {
    const newErrors = {};
    if (!form.shelterName.trim()) newErrors.shelterName = 'Required';
    if (!form.address.trim()) newErrors.address = 'Required';
    if (!form.itemType) newErrors.itemType = 'Required';
    if (!form.neededQty || Number(form.neededQty) < 0) newErrors.neededQty = 'Must be ≥ 0';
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
    <Modal isOpen={isOpen} onClose={onClose} title={initialData ? 'Edit Shelter Request' : 'New Shelter Request'} size="md">
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Input
          label="Shelter Name"
          name="shelterName"
          value={form.shelterName}
          onChange={handleChange}
          error={errors.shelterName}
          placeholder="Rainbow Home for Street Children"
        />
        <Input
          label="Address"
          name="address"
          value={form.address}
          onChange={handleChange}
          error={errors.address}
          placeholder="BTM Layout 2nd Stage, Bengaluru"
        />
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
            label="Needed Quantity"
            name="neededQty"
            type="number"
            min="0"
            value={form.neededQty}
            onChange={handleChange}
            error={errors.neededQty}
            placeholder="100"
          />
        </div>
        <Select
          label="Urgency"
          name="urgency"
          value={form.urgency}
          onChange={handleChange}
          options={[
            { value: 'NORMAL', label: 'Normal' },
            { value: 'URGENT', label: 'Urgent' },
          ]}
        />
        <div className="flex gap-3 pt-2">
          <Button variant="secondary" type="button" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" className="flex-1" loading={loading}>
            <Loader2 className="h-4 w-4" /> {initialData ? 'Update' : 'Create'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}