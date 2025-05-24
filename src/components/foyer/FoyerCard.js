// src/components/foyer/FoyerCard.js
import React from 'react';
import Button from '../common/Button';

function FoyerCard({ foyer, onSelectFoyer }) {
  const memberCount = foyer.membres ? foyer.membres.length : 0;

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 text-gray-800 flex flex-col justify-between h-full">
      <div>
        <h4 className="text-xl font-bold mb-2 text-green-700">{foyer.nom}</h4>
        <p className="text-sm text-gray-600 mb-4">Membres: {memberCount}</p>
        <p className="text-xs text-gray-500 break-all">ID: {foyer.id}</p>
      </div>
      <Button
        onClick={() => onSelectFoyer(foyer.id)}
        className="mt-4 w-full bg-green-500 hover:bg-green-600 text-white"
      >
        Gérer
      </Button>
    </div>
  );
}

export default FoyerCard;
