// src/pages/DashboardPage.js
import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/common/Button'; // Importe le composant Button

function DashboardPage() {
  const { user, auth } = useAuth(); // Récupère l'utilisateur et l'instance auth du contexte

  const handleSignOut = async () => {
    if (auth) {
      try {
        await auth.signOut();
      } catch (error) {
        console.error("Erreur de déconnexion:", error);
      }
    }
  };

  return (
    <div className="bg-white bg-opacity-10 backdrop-filter backdrop-blur-lg rounded-2xl shadow-2xl p-8 max-w-md w-full text-center border border-white border-opacity-20">
      <h2 className="text-3xl font-bold mb-4 text-white drop-shadow-lg">
        Tableau de Bord
      </h2>
      <p className="text-xl font-semibold mb-4">
        Bienvenue, {user?.email || 'Utilisateur anonyme'} !
      </p>
      <p className="text-sm break-all font-mono bg-white bg-opacity-20 p-2 rounded-lg mb-6">
        Votre ID Utilisateur: {user?.uid}
      </p>
      <p className="text-md text-gray-200 mb-8">
        Ceci est votre tableau de bord. Les fonctionnalités de gestion de foyer, de plats et de planning seront ajoutées ici.
      </p>
      <Button
        onClick={handleSignOut}
        className="w-full py-3 px-6 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105"
      >
        Déconnexion
      </Button>
    </div>
  );
}

export default DashboardPage;
