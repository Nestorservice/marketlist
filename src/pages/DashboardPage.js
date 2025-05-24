// src/pages/DashboardPage.js
import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useFoyer } from '../contexts/FoyerContext';
import LoadingSpinner from '../components/common/LoadingSpinner';

// Importe les pages spécifiques à chaque section
import FoyersPage from './FoyersPage';
// import PlatsPage from './PlatsPage'; // À créer plus tard
// import PlanningPage from './PlanningPage'; // À créer plus tard
// import StockPage from './StockPage'; // À créer plus tard
// import CoursesPage from './CoursesPage'; // À créer plus tard
// import SettingsPage from './SettingsPage'; // À créer plus tard

function DashboardPage({ activeSection }) {
  const { user } = useAuth();
  const { foyerLoading, foyerError } = useFoyer();

  if (foyerLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  // Affiche un message d'erreur clair si le foyer ne peut pas être chargé
  if (foyerError) {
    return (
      <div className="bg-white p-8 rounded-xl shadow-lg text-red-600 border border-red-300 text-center">
        <h2 className="text-2xl font-bold mb-4">Problème de Foyer</h2>
        <p className="mb-4">{foyerError}</p>
        <p className="text-gray-700">
          Veuillez vérifier votre connexion Internet et les paramètres de votre projet Firebase.
          Si le problème persiste, essayez de vous déconnecter et de vous reconnecter.
        </p>
      </div>
    );
  }

  // Affiche la section active
  const renderSection = () => {
    switch (activeSection) {
      case 'foyers':
        return <FoyersPage />;
      case 'plats':
        return (
          <div className="bg-white p-8 rounded-xl shadow-lg text-gray-800 min-h-[60vh]">
            <h2 className="text-3xl font-bold mb-4 text-green-700">Page des Plats</h2>
            <p>Contenu de la gestion des plats à venir...</p>
          </div>
        );
      case 'planning':
        return (
          <div className="bg-white p-8 rounded-xl shadow-lg text-gray-800 min-h-[60vh]">
            <h2 className="text-3xl font-bold mb-4 text-green-700">Page du Planning</h2>
            <p>Contenu de la planification des repas à venir...</p>
          </div>
        );
      case 'stock':
        return (
          <div className="bg-white p-8 rounded-xl shadow-lg text-gray-800 min-h-[60vh]">
            <h2 className="text-3xl font-bold mb-4 text-green-700">Page du Stock</h2>
            <p>Contenu de la gestion du stock à venir...</p>
          </div>
        );
      case 'courses':
        return (
          <div className="bg-white p-8 rounded-xl shadow-lg text-gray-800 min-h-[60vh]">
            <h2 className="text-3xl font-bold mb-4 text-green-700">Page des Courses</h2>
            <p>Contenu de la liste de courses à venir...</p>
          </div>
        );
      case 'settings':
        return (
          <div className="bg-white p-8 rounded-xl shadow-lg text-gray-800 min-h-[60vh]">
            <h2 className="text-3xl font-bold mb-4 text-green-700">Page des Paramètres</h2>
            <p>Contenu des paramètres de l'application à venir...</p>
          </div>
        );
      default:
        return (
          <div className="bg-white p-8 rounded-xl shadow-lg text-gray-800 min-h-[60vh]">
            <h2 className="text-3xl font-bold mb-4 text-green-700">Bienvenue !</h2>
            <p>Sélectionnez une section dans le menu latéral.</p>
          </div>
        );
    }
  };

  return (
    <div className="w-full h-full">
      {renderSection()}
    </div>
  );
}

export default DashboardPage;
