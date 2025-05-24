// src/contexts/AuthContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  onAuthStateChanged,
  signInAnonymously,
  signInWithCustomToken
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db, appId, initialAuthToken } from '../services/firebase';

const AuthContext = createContext();

// Hook personnalisé pour accéder au contexte
export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 🚨 Vérifie que Firebase est bien initialisé
    if (!auth || !db || !appId) {
      console.error("🚨 Erreur critique : Firebase n'est pas correctement initialisé !");
      alert("Erreur critique : Firebase non initialisé. Vérifie ton fichier firebase.js !");
      setLoading(false);
      return;
    }

    // 👂 Écoute les changements d'état d'authentification
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      try {
        if (currentUser) {
          setUser(currentUser);
          console.log("✅ Utilisateur connecté :", currentUser.uid);

          const userDocRef = doc(db, `artifacts/${appId}/users/${currentUser.uid}/userData`, 'profile');

          try {
            const docSnap = await getDoc(userDocRef);

            if (!docSnap.exists()) {
              console.warn("📄 Profil utilisateur inexistant. Création du document...");
              await setDoc(userDocRef, {
                email: currentUser.email || null,
                createdAt: new Date().toISOString(),
                lastLogin: new Date().toISOString(),
                appIdentifier: appId,
                foyerId: null
              });
            } else {
              console.log("📄 Profil utilisateur trouvé. Mise à jour de la date de connexion...");
              await setDoc(
                userDocRef,
                { lastLogin: new Date().toISOString() },
                { merge: true }
              );
            }
          } catch (firestoreError) {
            console.error("🔥 Erreur Firestore lors de l'accès au document utilisateur :", firestoreError);
            alert("Erreur lors de l'accès ou de la mise à jour des données utilisateur.");
          }
        } else {
          console.warn("⚠️ Aucun utilisateur connecté. Tentative de connexion automatique...");

          if (initialAuthToken) {
            console.log("🔐 Tentative de connexion avec un token personnalisé...");
            await signInWithCustomToken(auth, initialAuthToken);
          } else {
            console.log("🔓 Connexion anonyme en cours...");
            await signInAnonymously(auth);
          }
        }
      } catch (authError) {
        console.error("🚫 Erreur d'authentification :", authError);
        alert("Erreur d'authentification automatique : " + authError.message);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const value = {
    user,
    loading,
    auth
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading ? children : <p style={{ color: 'red' }}>Chargement de l'authentification...</p>}
    </AuthContext.Provider>
  );
};
