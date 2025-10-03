import React, { useState } from 'react';
import api from '../api';

export default function BatchImportModal({ armyId, onClose, onModelsImported }) {
  const [input, setInput] = useState('');
  const [preview, setPreview] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePreview = () => {
    const models = input.split('\n').map(name => ({
      name: name.trim(),
      printed: false,
      painted: false,
      based: false,
      gameReady: false,
    })).filter(m => m.name);
    setPreview(models);
  };

  const handleImport = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/models/batch', { army: armyId, models: preview });
      onModelsImported(res.data);
      onClose();
    } catch {
      setError('Import failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-xl shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Batch Import Models</h2>
        <textarea rows={6} value={input} onChange={e => setInput(e.target.value)} placeholder="One model per line" className="w-full border px-3 py-2 rounded mb-4" />
        <button onClick={handlePreview} className="bg-blue-500 text-white px-4 py-2 rounded mb-4">Preview Models</button>
        {preview.length > 0 && (
          <ul className="list-disc pl-5 text-sm mb-4">
            {preview.map((m, i) => <li key={i}>{m.name}</li>)}
          </ul>
        )}
        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
          <button onClick={handleImport} className="px-4 py-2 bg-green-600 text-white rounded">{loading ? 'Importing...' : 'Confirm Import'}</button>
        </div>
      </div>
    </div>
  );
}