// src/contexts/FoyerContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db, appId } from '../services/firebase';
import { useAuth } from './AuthContext';
import { getUserFoyers, getFoyer, updateUserFoyerId, getUserProfile } from '../services/firestore';

// Crée le contexte du foyer
const FoyerContext = createContext();

// Hook personnalisé pour utiliser le contexte du foyer
export const useFoyer = () => {
  return useContext(FoyerContext);
};

// Fournisseur du contexte du foyer
export const FoyerProvider = ({ children }) => {
  const { user, loading: authLoading } = useAuth();
  const [userFoyers, setUserFoyers] = useState([]); // Liste de tous les foyers de l'utilisateur
  const [selectedFoyerId, setSelectedFoyerId] = useState(null); // ID du foyer actuellement sélectionné
  const [selectedFoyer, setSelectedFoyer] = useState(null); // Détails du foyer sélectionné
  const [foyerLoading, setFoyerLoading] = useState(true);
  const [foyerError, setFoyerError] = useState(null);

  // Effet pour charger la liste des foyers de l'utilisateur et gérer la sélection par défaut
  useEffect(() => {
    console.log("FoyerContext: useEffect (user/authLoading) triggered. user:", user?.uid, "authLoading:", authLoading);
    if (authLoading || !user || !user.uid) {
      setUserFoyers([]);
      setSelectedFoyer(null);
      setSelectedFoyerId(null);
      setFoyerLoading(false);
      console.log("FoyerContext: User not authenticated or loading, resetting foyer state.");
      return;
    }

    setFoyerLoading(true);
    setFoyerError(null);

    // Écouteur en temps réel sur le profil utilisateur pour réagir aux changements de foyerId
    const userProfileDocRef = doc(db, `artifacts/${appId}/users/${user.uid}/userData`, 'profile');
    console.log("FoyerContext: Attaching onSnapshot to user profile:", userProfileDocRef.path);

    const unsubscribeUserProfile = onSnapshot(userProfileDocRef, async (docSnap) => {
      console.log("FoyerContext: User profile snapshot received.");
      if (docSnap.exists()) {
        const profileData = docSnap.data();
        const currentFoyerIdFromProfile = profileData.foyerId;
        console.log("FoyerContext: Profile Data:", profileData, "Current Foyer ID from Profile:", currentFoyerIdFromProfile);

        try {
          const foyers = await getUserFoyers(user.uid);
          setUserFoyers(foyers);
          console.log("FoyerContext: getUserFoyers returned:", foyers);

          // Si le foyerId du profil a changé ou si aucun foyer n'est sélectionné
          if (selectedFoyerId !== currentFoyerIdFromProfile) {
            if (currentFoyerIdFromProfile && foyers.some(f => f.id === currentFoyerIdFromProfile)) {
              setSelectedFoyerId(currentFoyerIdFromProfile);
              console.log("FoyerContext: Setting selectedFoyerId from profile:", currentFoyerIdFromProfile);
            } else if (foyers.length > 0) {
              // Si l'utilisateur n'est pas lié à un foyer spécifique mais en a, sélectionner le premier
              setSelectedFoyerId(foyers[0].id);
              console.log("FoyerContext: Setting selectedFoyerId to first available foyer:", foyers[0].id);
            } else {
              setSelectedFoyerId(null);
              console.log("FoyerContext: No foyers available, setting selectedFoyerId to null.");
            }
          } else if (!selectedFoyerId && foyers.length > 0) {
            // Si aucun foyer n'est sélectionné mais qu'il y en a dans la liste, sélectionner le premier
            setSelectedFoyerId(foyers[0].id);
            console.log("FoyerContext: No selectedFoyerId, but foyers available. Setting to first:", foyers[0].id);
          } else if (!selectedFoyerId && foyers.length === 0) {
            // Si aucun foyer et aucune sélection
            setSelectedFoyerId(null);
            console.log("FoyerContext: No foyers and no selectedFoyerId.");
          }
        } catch (error) {
          console.error("FoyerContext: Erreur lors du chargement des foyers de l'utilisateur:", error);
          setFoyerError(`Erreur: ${error.message}`);
        } finally {
          setFoyerLoading(false);
          console.log("FoyerContext: Foyer loading finished.");
        }
      } else {
        // Profil utilisateur introuvable, réinitialiser les foyers
        console.log("FoyerContext: User profile does not exist, resetting foyer state.");
        setUserFoyers([]);
        setSelectedFoyer(null);
        setSelectedFoyerId(null);
        setFoyerLoading(false);
      }
    }, (error) => {
      console.error("FoyerContext: Erreur d'écoute du profil utilisateur:", error);
      setFoyerError(`Erreur de profil: ${error.message}`);
      setFoyerLoading(false);
    });

    return () => {
      console.log("FoyerContext: Unsubscribing from user profile.");
      unsubscribeUserProfile();
    };
  }, [user, authLoading, selectedFoyerId]); // selectedFoyerId ajouté pour réagir si la sélection change de l'extérieur

  // Effet pour charger les détails du foyer sélectionné
  useEffect(() => {
    let unsubscribeSelectedFoyer = () => {}; // Fonction de nettoyage par défaut

    console.log("FoyerContext: useEffect (selectedFoyerId) triggered. selectedFoyerId:", selectedFoyerId);

    if (selectedFoyerId && db) {
      const foyerDocRef = doc(db, `artifacts/${appId}/foyers`, selectedFoyerId);
      console.log("FoyerContext: Attaching onSnapshot to selected foyer:", foyerDocRef.path);

      unsubscribeSelectedFoyer = onSnapshot(foyerDocRef, (docSnap) => {
        console.log("FoyerContext: Selected foyer snapshot received.");
        if (docSnap.exists()) {
          setSelectedFoyer({ id: docSnap.id, ...docSnap.data() });
          console.log("FoyerContext: Selected foyer data:", docSnap.data());
        } else {
          // Si le foyer sélectionné n'existe plus
          console.warn(`Foyer avec l'ID ${selectedFoyerId} introuvable. Désélection.`);
          setSelectedFoyer(null);
          setSelectedFoyerId(null);
          // Si l'utilisateur était lié à ce foyer, délier son profil
          if (user && user.uid && user.foyerId === selectedFoyerId) {
            updateUserFoyerId(user.uid, null).catch(console.error);
            console.log("FoyerContext: Unlinking user from missing foyer.");
          }
        }
      }, (error) => {
        console.error("FoyerContext: Erreur d'écoute du foyer sélectionné:", error);
        setFoyerError(`Erreur de chargement du foyer sélectionné: ${error.message}`);
      });
    } else {
      setSelectedFoyer(null); // Réinitialiser si pas d'ID sélectionné
      console.log("FoyerContext: No selectedFoyerId, resetting selectedFoyer to null.");
    }

    return () => {
      console.log("FoyerContext: Unsubscribing from selected foyer.");
      unsubscribeSelectedFoyer(); // Nettoyage de l'écouteur
    };
  }, [selectedFoyerId, user, db]); // Dépend de l'ID du foyer sélectionné et de l'utilisateur

  // Fonction pour sélectionner un foyer
  const selectFoyer = async (foyerId) => {
    console.log("FoyerContext: selectFoyer called with:", foyerId);
    setSelectedFoyerId(foyerId);
    // Mettre à jour le foyerId dans le profil utilisateur si différent
    if (user && user.uid) {
      const userProfile = await getUserProfile(user.uid);
      if (userProfile && userProfile.foyerId !== foyerId) {
        console.log("FoyerContext: Updating user profile foyerId to:", foyerId);
        updateUserFoyerId(user.uid, foyerId).catch(console.error);
      } else {
        console.log("FoyerContext: User profile foyerId already matches or no profile found.");
      }
    } else {
      console.log("FoyerContext: User not authenticated, cannot update profile foyerId.");
    }
  };

  const value = {
    userFoyers,
    selectedFoyerId,
    selectedFoyer,
    selectFoyer, // Assurez-vous que selectFoyer est bien inclus ici
    foyerLoading,
    foyerError,
  };

  return (
    <FoyerContext.Provider value={value}>
      {children}
    </FoyerContext.Provider>
  );
};
