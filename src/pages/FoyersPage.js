// src/pages/FoyersPage.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useFoyer } from '../contexts/FoyerContext';
import FoyerList from '../components/foyer/FoyerList';
import CreateFoyerForm from '../components/foyer/CreateFoyerForm';
import JoinFoyerForm from '../components/foyer/JoinFoyerForm';
import FoyerDetails from '../components/foyer/FoyerDetails';
import LoadingSpinner from '../components/common/LoadingSpinner';

function FoyersPage() {
  const { user } = useAuth();
  // Destructuration de selectFoyer ici
  const { userFoyers, selectedFoyerId, selectedFoyer, selectFoyer, foyerLoading, foyerError } = useFoyer();

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showJoinForm, setShowJoinForm] = useState(false);

  console.log("FoyersPage: Rendering. userFoyers:", userFoyers, "foyerLoading:", foyerLoading, "selectedFoyerId:", selectedFoyerId, "selectedFoyer:", selectedFoyer);


  // Réinitialiser les formulaires si un foyer est sélectionné ou si l'utilisateur n'a pas de foyers
  useEffect(() => {
    console.log("FoyersPage: useEffect (selectedFoyerId/userFoyers) triggered.");
    // S'assurer que userFoyers est un tableau avant d'accéder à .length
    if (selectedFoyerId || (userFoyers && userFoyers.length === 0)) {
      setShowCreateForm(false);
      setShowJoinForm(false);
      console.log("FoyersPage: Resetting forms (selectedFoyerId or no foyers).");
    }
  }, [selectedFoyerId, userFoyers]); // Dépendance sur userFoyers pour réagir à son chargement

  // Si l'utilisateur n'a pas de foyer lié via son profil, mais qu'il a des foyers dans userFoyers,
  // on peut automatiquement sélectionner le premier pour l'affichage des détails
  useEffect(() => {
    console.log("FoyersPage: useEffect (user/userFoyers/selectedFoyerId) triggered for auto-selection.");
    if (user && user.uid && !user.foyerId && userFoyers && userFoyers.length > 0 && !selectedFoyerId) {
      console.log("FoyersPage: Attempting auto-selection of first foyer.");
      // Vérification défensive avant d'appeler selectFoyer
      if (typeof selectFoyer === 'function') {
        selectFoyer(userFoyers[0].id);
      } else {
        console.warn("FoyersPage: selectFoyer n'est pas une fonction lors de la sélection automatique.");
      }
    }
  }, [user, userFoyers, selectedFoyerId, selectFoyer]);


  if (foyerLoading) {
    console.log("FoyersPage: Displaying LoadingSpinner.");
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (foyerError) {
    console.log("FoyersPage: Displaying Foyer Error:", foyerError);
    return <p className="text-red-500">Erreur de chargement des foyers: {foyerError}</p>;
  }

  // Fonctions de rappel pour les formulaires de création/jointure
  const handleFoyerCreatedOrJoined = (foyerId) => {
    console.log("FoyersPage: handleFoyerCreatedOrJoined called. Foyer ID:", foyerId);
    // Vérification défensive avant d'appeler selectFoyer
    if (typeof selectFoyer === 'function') {
      selectFoyer(foyerId); // Sélectionne le nouveau foyer
    } else {
      console.error("handleFoyerCreatedOrJoined: selectFoyer n'est pas une fonction !");
      // Vous pourriez vouloir afficher un message à l'utilisateur ici
    }
    setShowCreateForm(false);
    setShowJoinForm(false);
  };

  const handleCancelForm = () => {
    console.log("FoyersPage: handleCancelForm called.");
    setShowCreateForm(false);
    setShowJoinForm(false);
  };

  // Fonction pour revenir à la liste des foyers
  const handleBackToList = () => {
    console.log("FoyersPage: handleBackToList called.");
    // Vérification défensive avant d'appeler selectFoyer
    if (typeof selectFoyer === 'function') {
      selectFoyer(null); // Désélectionne le foyer actuel
    } else {
      console.error("handleBackToList: selectFoyer n'est pas une fonction !");
    }
  };

  // Logique d'affichage conditionnel
  if (showCreateForm) {
    console.log("FoyersPage: Displaying CreateFoyerForm.");
    return <CreateFoyerForm onFoyerCreated={handleFoyerCreatedOrJoined} onCancel={handleCancelForm} />;
  }

  if (showJoinForm) {
    console.log("FoyersPage: Displaying JoinFoyerForm.");
    return <JoinFoyerForm onFoyerJoined={handleFoyerCreatedOrJoined} onCancel={handleCancelForm} />;
  }

  if (selectedFoyerId && selectedFoyer) {
    console.log("FoyersPage: Displaying FoyerDetails for selectedFoyerId:", selectedFoyerId);
    return <FoyerDetails onBackToList={handleBackToList} />;
  }

  console.log("FoyersPage: Displaying FoyerList.");
  return (
    <FoyerList
      onCreateNewFoyer={() => setShowCreateForm(true)}
      onJoinExistingFoyer={() => setShowJoinForm(true)}
    />
  );
}

export default FoyersPage;
