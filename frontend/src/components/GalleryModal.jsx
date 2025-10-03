import React from 'react';

export default function GalleryModal({ model, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-2xl w-full shadow-lg relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-xl"
        >
          ✖
        </button>

        <h2 className="text-xl font-semibold mb-4">{model.name}</h2>

        {model.imageUrl && (
          <img
            src={model.imageUrl}
            alt={`${model.name} preview`}
            className="w-full max-h-[500px] object-contain rounded mb-4"
          />
        )}

        {model.stlUrl && (
          <a
            href={model.stlUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline text-sm"
          >
            🔗 View STL File
          </a>
        )}
      </div>
    </div>
  );
}
