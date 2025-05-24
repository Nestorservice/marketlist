// src/components/foyer/FoyerList.js
import React from 'react';
import FoyerCard from './FoyerCard';
import Button from '../common/Button';
import { useFoyer } from '../../contexts/FoyerContext';
import LoadingSpinner from '../common/LoadingSpinner'; // Assurez-vous d'importer LoadingSpinner

function FoyerList({ onCreateNewFoyer, onJoinExistingFoyer }) {
  const { userFoyers, selectFoyer, foyerLoading, foyerError } = useFoyer();

  if (foyerLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (foyerError) {
    return <p className="text-red-500">Erreur lors du chargement des foyers: {foyerError}</p>;
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg text-gray-800 border border-gray-200">
      <h3 className="text-2xl font-bold mb-6 text-green-700">Mes Foyers</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {/* Correction ici : Vérifiez si userFoyers est défini avant d'accéder à .length */}
        {userFoyers && userFoyers.length > 0 ? (
          userFoyers.map((foyer) => (
            <FoyerCard key={foyer.id} foyer={foyer} onSelectFoyer={selectFoyer} />
          ))
        ) : (
          <p className="text-lg text-gray-600 col-span-full text-center">
            Vous n'êtes lié à aucun foyer pour le moment.
          </p>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-4 mt-6">
        <Button
          onClick={onCreateNewFoyer}
          className="bg-green-600 hover:bg-green-700 text-white flex-1"
        >
          Créer un Nouveau Foyer
        </Button>
        <Button
          onClick={onJoinExistingFoyer}
          className="bg-purple-600 hover:bg-purple-700 text-white flex-1"
        >
          Rejoindre un Foyer Existant
        </Button>
      </div>
    </div>
  );
}

export default FoyerList;
