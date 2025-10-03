import React, { useState } from 'react';
import api from '../api';

export default function AddModelModal({ armyId, onClose, onModelAdded }) {
  const [form, setForm] = useState({
    name: '',
    printed: false,
    painted: false,
    based: false,
    gameReady: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/models', { ...form, army: armyId });
      onModelAdded(res.data);
      onClose();
    } catch {
      setError('Failed to add model.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Add New Model</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Model Name" className="w-full border px-3 py-2 rounded" />
          {['printed', 'painted', 'based', 'gameReady'].map(flag => (
            <label key={flag} className="flex items-center gap-2">
              <input type="checkbox" name={flag} checked={form[flag]} onChange={handleChange} />
              <span>{flag.charAt(0).toUpperCase() + flag.slice(1)}</span>
            </label>
          ))}
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">{loading ? 'Adding...' : 'Add Model'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}