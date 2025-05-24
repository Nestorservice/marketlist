// src/components/layout/Header.js
import React from 'react';
import Button from '../common/Button';
import { useAuth } from '../../contexts/AuthContext';

function Header({ toggleSidebar }) {
  const { auth, user } = useAuth();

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
    <header className="bg-green-600 text-white p-4 shadow-md flex items-center justify-between fixed top-0 left-0 w-full z-20 md:ml-64 md:w-[calc(100%-16rem)]">
      {/* Bouton pour ouvrir/fermer la sidebar sur mobile */}
      <button
        onClick={toggleSidebar}
        className="md:hidden text-white focus:outline-none mr-4"
        aria-label="Toggle sidebar"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
        </svg>
      </button>

      <h1 className="text-2xl font-bold flex-grow text-left">
        Gestionnaire de Repas
      </h1>

      <div className="flex items-center space-x-4">
        {user?.email && (
          <span className="text-sm hidden sm:inline-block">
            Connecté en tant que: <span className="font-semibold">{user.email}</span>
          </span>
        )}
        <Button
          onClick={handleSignOut}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 text-sm rounded-lg shadow-md"
        >
          Déconnexion
        </Button>
      </div>
    </header>
  );
}

export default Header;
