// src/App.js
import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { FoyerProvider } from './contexts/FoyerContext';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import LoadingSpinner from './components/common/LoadingSpinner';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';

function AppContent() {
  const { user, loading: authLoading } = useAuth();
  const [activeSection, setActiveSection] = useState('foyers'); // État pour la section active du tableau de bord
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // État pour la visibilité de la sidebar sur mobile

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Afficher un spinner si l'authentification est en cours de chargement
  if (authLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {user ? (
        <>
          {/* Header pour les utilisateurs connectés */}
          <Header toggleSidebar={toggleSidebar} />

          {/* Sidebar pour les utilisateurs connectés */}
          <Sidebar
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            isSidebarOpen={isSidebarOpen}
            toggleSidebar={toggleSidebar}
          />

          {/* Contenu principal du tableau de bord */}
          <main className="flex-1 p-4 mt-16 md:ml-64 md:mt-0 md:p-8 transition-all duration-300 ease-in-out">
            <DashboardPage activeSection={activeSection} />
          </main>
        </>
      ) : (
        // Page d'authentification si non connecté
        <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-green-600 to-green-800">
          <AuthPage />
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <FoyerProvider>
        <AppContent />
      </FoyerProvider>
    </AuthProvider>
  );
}

export default App;
