import React, { useEffect, useState } from 'react';
import api from '../api';
import ModelCard from '../components/ModelCard';
import AddModelModal from '../components/AddModelModal';
import BatchImportModal from '../components/BatchImportModal';
import CSVImportModal from '../components/CSVImportModal';
import ArmyGallery from '../components/ArmyGallery';

export default function Dashboard() {
  const [games, setGames] = useState([]);
  const [armies, setArmies] = useState([]);
  const [models, setModels] = useState([]);
  const [selectedGame, setSelectedGame] = useState('');
  const [selectedArmy, setSelectedArmy] = useState('');
  const [activeTab, setActiveTab] = useState('tracker');
  const [showOnlyWithFiles, setShowOnlyWithFiles] = useState(false);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [showCSVModal, setShowCSVModal] = useState(false);

  useEffect(() => {
    api.get('/games').then(res => {
      setGames(res.data);
      setSelectedGame(res.data[0]?._id);
    });
  }, []);

  useEffect(() => {
    if (selectedGame) {
      api.get(`/armies?gameId=${selectedGame}`).then(res => {
        setArmies(res.data);
        setSelectedArmy(res.data[0]?._id);
      });
    }
  }, [selectedGame]);

  useEffect(() => {
    if (selectedArmy) {
      api.get(`/models?armyId=${selectedArmy}`).then(res => {
        setModels(res.data);
      });
    }
  }, [selectedArmy]);

  const handleStatusUpdate = (id, updatedModel) => {
    api.patch(`/models/${id}`, updatedModel).then(res => {
      setModels(models.map(m => (m._id === id ? res.data : m)));
    });
  };

  const handleModelAdded = (newModel) => {
    setModels(prev => [...prev, newModel]);
  };

  const handleModelsImported = (newModels) => {
    setModels(prev => [...prev, ...newModels]);
  };

  const gameReadyCount = models.filter(m => m.gameReady).length;
  const totalModels = models.length;
  const progressPercent = Math.round((gameReadyCount / totalModels) * 100);

  const filteredModels = showOnlyWithFiles
    ? models.filter(m => m.imageUrl || m.stlUrl)
    : models;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Dropdowns */}
      <div className="flex gap-4 mb-6">
        <select
          className="bg-blue-900 text-white px-4 py-2 rounded"
          value={selectedGame}
          onChange={e => setSelectedGame(e.target.value)}
        >
          {games.map(game => (
            <option key={game._id} value={game._id}>{game.name}</option>
          ))}
        </select>

        <select
          className="bg-blue-900 text-white px-4 py-2 rounded"
          value={selectedArmy}
          onChange={e => setSelectedArmy(e.target.value)}
        >
          {armies.map(army => (
            <option key={army._id} value={army._id}>{army.name}</option>
          ))}
        </select>
      </div>

      {/* Progress Indicator */}
      <div className="flex items-center gap-4 mb-6">
        <div className="relative w-20 h-20">
          <svg className="absolute top-0 left-0 w-full h-full">
            <circle cx="40" cy="40" r="35" stroke="#e5e7eb" strokeWidth="10" fill="none" />
            <circle
              cx="40"
              cy="40"
              r="35"
              stroke="#10b981"
              strokeWidth="10"
              fill="none"
              strokeDasharray="220"
              strokeDashoffset={220 - (220 * progressPercent) / 100}
              strokeLinecap="round"
              transform="rotate(-90 40 40)"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-blue-900 font-bold">
            <span>{progressPercent}%</span>
            <span className="text-sm text-gray-500">{gameReadyCount}/{totalModels}</span>
          </div>
        </div>
        <span className="text-lg font-semibold">Game Ready</span>
      </div>

      {/* Tab Toggle */}
      <div className="flex gap-4 mb-4">
        <button
          onClick={() => setActiveTab('tracker')}
          className={`px-4 py-2 rounded ${activeTab === 'tracker' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
        >
          📋 Tracker View
        </button>
        <button
          onClick={() => setActiveTab('gallery')}
          className={`px-4 py-2 rounded ${activeTab === 'gallery' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
        >
          🖼️ Gallery View
        </button>
      </div>

      {/* Filter Toggle */}
      <div className="flex items-center gap-2 mb-4">
        <label className="text-sm font-medium">📁 Show only models with files</label>
        <input
          type="checkbox"
          checked={showOnlyWithFiles}
          onChange={() => setShowOnlyWithFiles(prev => !prev)}
        />
      </div>

      {/* Tab Content */}
      {activeTab === 'tracker' ? (
        <div className="grid gap-4 mb-6">
          {filteredModels.map(model => (
            <ModelCard
              key={model._id}
              model={model}
              onUpdate={updated => handleStatusUpdate(model._id, updated)}
            />
          ))}
        </div>
      ) : (
        <ArmyGallery models={models} />
      )}

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          onClick={() => setShowAddModal(true)}
        >
          ➕ Add Model
        </button>
        <button
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          onClick={() => setShowBatchModal(true)}
        >
          📦 Batch Import
        </button>
        <button
          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
          onClick={() => setShowCSVModal(true)}
        >
          📄 Import CSV
        </button>
      </div>

      {/* Modals */}
      {showAddModal && (
        <AddModelModal
          armyId={selectedArmy}
          onClose={() => setShowAddModal(false)}
          onModelAdded={handleModelAdded}
        />
      )}
      {showBatchModal && (
        <BatchImportModal
          armyId={selectedArmy}
          onClose={() => setShowBatchModal(false)}
          onModelsImported={handleModelsImported}
        />
      )}
      {showCSVModal && (
        <CSVImportModal
          armyId={selectedArmy}
          onClose={() => setShowCSVModal(false)}
          onModelsImported={handleModelsImported}
        />
      )}
    </div>
  );
}