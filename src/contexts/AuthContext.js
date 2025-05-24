// src/contexts/AuthContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged, signInAnonymously, signInWithCustomToken } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db, appId, initialAuthToken } from '../services/firebase';

// Crée le contexte d'authentification
// Creates the authentication context
const AuthContext = createContext();

// Hook personnalisé pour utiliser le contexte d'authentification
// Custom hook to use the authentication context
export const useAuth = () => {
  return useContext(AuthContext);
};

// Fournisseur du contexte d'authentification
// Authentication context provider
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // L'objet utilisateur Firebase
  const [loading, setLoading] = useState(true); // État de chargement de l'authentification

  useEffect(() => {
    // S'assure que Firebase Auth est initialisé avant d'attacher l'écouteur
    // Ensures Firebase Auth is initialized before attaching the listener
    if (!auth) {
      console.error("Firebase Auth n'est pas initialisé.");
      setLoading(false);
      return;
    }

    // Écouteur de l'état d'authentification Firebase
    // Firebase authentication state listener
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        // Créer ou mettre à jour le document utilisateur dans Firestore
        // Create or update the user document in Firestore
        const userDocRef = doc(db, `artifacts/${appId}/users/${currentUser.uid}/userData`, 'profile');
        let userProfile = null;
        const docSnap = await getDoc(userDocRef);

        if (!docSnap.exists()) {
          // Si le document n'existe pas, le crée
          // If document doesn't exist, create it
          userProfile = {
            email: currentUser.email || null,
            createdAt: new Date().toISOString(),
            lastLogin: new Date().toISOString(),
            appIdentifier: appId,
            foyerId: null // Initialise l'ID du foyer à null
          };
          await setDoc(userDocRef, userProfile);
        } else {
          // Met à jour la date de dernière connexion si le document existe
          // Update last login date if document exists
          userProfile = docSnap.data();
          await setDoc(userDocRef, { lastLogin: new Date().toISOString() }, { merge: true });
        }
        // Met à jour l'état de l'utilisateur avec les données du profil, y compris foyerId
        // Update user state with profile data, including foyerId
        setUser({ ...currentUser, ...userProfile });

      } else {
        setUser(null);
        // Tente de se connecter avec le token personnalisé ou anonymement si non connecté
        // Tries to sign in with custom token or anonymously if not logged in
        try {
          if (initialAuthToken) {
            await signInWithCustomToken(auth, initialAuthToken);
          } else {
            await signInAnonymously(auth);
          }
        } catch (error) {
          console.error("Erreur lors de la connexion automatique:", error);
          // Gérer l'erreur de manière plus visible si nécessaire
        }
      }
      setLoading(false); // L'authentification est prête
    });

    return () => unsubscribe(); // Nettoyage de l'écouteur lors du démontage du composant
  }, []); // Exécuté une seule fois au montage

  // Valeurs fournies par le contexte
  // Values provided by the context
  const value = {
    user,
    loading,
    auth // Expose l'instance auth pour les opérations de connexion/inscription/déconnexion
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children} {/* Affiche les enfants une fois que l'authentification est chargée */}
    </AuthContext.Provider>
  );
};
