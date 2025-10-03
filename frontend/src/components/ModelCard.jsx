import React, { useState } from 'react';
import GalleryModal from './GalleryModal';
import FileDropZone from './FileDropZone';

export default function ModelCard({ model, onUpdate }) {
  const statusFlags = ['printed', 'painted', 'based', 'gameReady'];
  const [showGallery, setShowGallery] = useState(false);

  const toggleFlag = (flag) => {
    const updated = { ...model, [flag]: !model[flag] };
    onUpdate(updated);
  };

  return (
    <div className="bg-white rounded shadow p-4">
      <h3 className="text-lg font-semibold text-blue-900 mb-2">{model.name}</h3>

      <div className="flex gap-4 flex-wrap mb-4">
        {statusFlags.map(flag => (
          <button
            key={flag}
            onClick={() => toggleFlag(flag)}
            className="flex items-center gap-1 text-sm"
          >
            <span>{flag.charAt(0).toUpperCase() + flag.slice(1)}</span>
            {model[flag] ? <span className="text-green-500">✅</span> : <span className="text-gray-400">❌</span>}
          </button>
        ))}
      </div>

      <div className="border-t pt-4">
        {model.imageUrl && (
          <img src={model.imageUrl} alt={model.name} className="w-32 h-32 object-cover rounded mb-2" />
        )}
        {model.stlUrl && (
          <a href={model.stlUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline text-sm">
            🔗 View STL File
          </a>
        )}
        {(model.imageUrl || model.stlUrl) && (
          <button onClick={() => setShowGallery(true)} className="text-blue-600 underline text-sm mt-2">
            🖼️ View Gallery
          </button>
        )}
        <FileDropZone modelId={model._id} onUploadComplete={onUpdate} />
      </div>

      {showGallery && <GalleryModal model={model} onClose={() => setShowGallery(false)} />}
    </div>
  );
}