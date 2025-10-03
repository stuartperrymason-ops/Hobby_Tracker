import React from 'react';

export default function ArmyGallery({ models }) {
  const imageModels = models.filter(m => m.imageUrl);

  if (imageModels.length === 0) {
    return <p className="text-gray-500 text-sm">No images uploaded for this army yet.</p>;
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {imageModels.map(model => (
        <div key={model._id} className="bg-white rounded shadow p-2">
          <img
            src={model.imageUrl}
            alt={model.name}
            className="w-full h-40 object-cover rounded mb-2 hover:scale-105 transition"
          />
          <p className="text-sm text-center font-medium text-blue-900">{model.name}</p>
        </div>
      ))}
    </div>
  );
}