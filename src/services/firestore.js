// src/services/firestore.js
import { collection, doc, setDoc, getDoc, updateDoc, query, where, getDocs, arrayUnion, arrayRemove, FieldValue } from 'firebase/firestore';
import { db, appId } from './firebase'; // Importe l'instance db et l'appId de notre config Firebase

// --- Fonctions de gestion des Foyers ---

/**
 * Crée un nouveau foyer dans Firestore.
 * @param {string} nomFoyer - Le nom du foyer.
 * @param {string} proprietaireId - L'UID de l'utilisateur propriétaire.
 * @param {Array<{id: string, nom: string, sexe: string, âge: number}>} [membresInitial = []] - Tableau des membres initiaux du foyer.
 * @returns {Promise<string>} L'ID du foyer nouvellement créé.
 */
export const createFoyer = async (nomFoyer, proprietaireId, membresInitial = []) => {
  try {
    // Crée une référence pour un nouveau document dans la sous-collection 'foyers' sous 'artifacts/{appId}'
    const foyersCollectionRef = collection(db, `artifacts/${appId}/foyers`);
    const newFoyerRef = doc(foyersCollectionRef); // Firestore générera automatiquement un ID pour ce document

    const foyerData = {
      nom: nomFoyer,
      date_creation: FieldValue.serverTimestamp(), // Utilisez FieldValue.serverTimestamp() pour une date côté serveur
      id_proprietaire: proprietaireId,
      membres: membresInitial // Le tableau des membres, initialisé à vide ou avec les membres fournis
    };

    await setDoc(newFoyerRef, foyerData);
    console.log("Nouveau foyer créé avec l'ID:", newFoyerRef.id);
    return newFoyerRef.id;
  } catch (error) {
    console.error("Erreur lors de la création du foyer:", error);
    throw error;
  }
};

/**
 * Récupère les données d'un foyer par son ID.
 * @param {string} foyerId - L'ID du foyer.
 * @returns {Promise<object|null>} Les données du foyer ou null si non trouvé.
 */
export const getFoyer = async (foyerId) => {
  try {
    const foyerDocRef = doc(db, `artifacts/${appId}/foyers`, foyerId);
    const foyerSnap = await getDoc(foyerDocRef);
    if (foyerSnap.exists()) {
      return { id: foyerSnap.id, ...foyerSnap.data() };
    } else {
      console.log("Aucun foyer trouvé avec l'ID:", foyerId);
      return null;
    }
  } catch (error) {
    console.error("Erreur lors de la récupération du foyer:", error);
    throw error;
  }
};

/**
 * Met à jour les données d'un foyer.
 * @param {string} foyerId - L'ID du foyer à mettre à jour.
 * @param {object} data - Les champs à mettre à jour.
 * @returns {Promise<void>}
 */
export const updateFoyer = async (foyerId, data) => {
  try {
    const foyerDocRef = doc(db, `artifacts/${appId}/foyers`, foyerId);
    await updateDoc(foyerDocRef, data);
    console.log("Foyer mis à jour avec succès:", foyerId);
  } catch (error) {
    console.error("Erreur lors de la mise à jour du foyer:", error);
    throw error;
  }
};

/**
 * Ajoute un membre à un foyer.
 * @param {string} foyerId - L'ID du foyer.
 * @param {object} membre - L'objet membre à ajouter ({id, nom, sexe, âge}).
 * @returns {Promise<void>}
 */
export const addFoyerMember = async (foyerId, membre) => {
  try {
    const foyerDocRef = doc(db, `artifacts/${appId}/foyers`, foyerId);
    await updateDoc(foyerDocRef, {
      membres: arrayUnion(membre) // arrayUnion ajoute l'élément s'il n'existe pas déjà
    });
    console.log("Membre ajouté au foyer:", foyerId);
  } catch (error) {
    console.error("Erreur lors de l'ajout d'un membre:", error);
    throw error;
  }
};

/**
 * Supprime un membre d'un foyer.
 * @param {string} foyerId - L'ID du foyer.
 * @param {object} membre - L'objet membre à supprimer (doit correspondre exactement).
 * @returns {Promise<void>}
 */
export const removeFoyerMember = async (foyerId, membre) => {
  try {
    const foyerDocRef = doc(db, `artifacts/${appId}/foyers`, foyerId);
    await updateDoc(foyerDocRef, {
      membres: arrayRemove(membre) // arrayRemove supprime l'élément s'il existe
    });
    console.log("Membre supprimé du foyer:", foyerId);
  } catch (error) {
    console.error("Erreur lors de la suppression d'un membre:", error);
    throw error;
  }
};

// --- Fonctions de gestion des utilisateurs (liées au foyer) ---

/**
 * Récupère le document de profil d'un utilisateur.
 * @param {string} userId - L'UID de l'utilisateur.
 * @returns {Promise<object|null>} Les données du profil utilisateur ou null.
 */
export const getUserProfile = async (userId) => {
  try {
    const userDocRef = doc(db, `artifacts/${appId}/users/${userId}/userData`, 'profile');
    const userSnap = await getDoc(userDocRef);
    if (userSnap.exists()) {
      return userSnap.data();
    }
    return null;
  } catch (error) {
    console.error("Erreur lors de la récupération du profil utilisateur:", error);
    throw error;
  }
};

/**
 * Met à jour le foyerId dans le profil utilisateur.
 * @param {string} userId - L'UID de l'utilisateur.
 * @param {string|null} foyerId - L'ID du foyer à lier, ou null pour délier.
 * @returns {Promise<void>}
 */
export const updateUserFoyerId = async (userId, foyerId) => {
  try {
    const userDocRef = doc(db, `artifacts/${appId}/users/${userId}/userData`, 'profile');
    await updateDoc(userDocRef, { foyerId: foyerId });
    console.log(`Profil utilisateur ${userId} mis à jour avec foyerId: ${foyerId}`);
  } catch (error) {
    console.error("Erreur lors de la mise à jour du foyerId de l'utilisateur:", error);
    throw error;
  }
};

/**
 * Recherche les foyers par nom (simple recherche pour l'exemple).
 * @param {string} nom - Le nom à rechercher.
 * @returns {Promise<Array<object>>} Tableau des foyers correspondants.
 */
export const searchFoyersByName = async (nom) => {
  try {
    const foyersCollectionRef = collection(db, `artifacts/${appId}/foyers`);
    const q = query(foyersCollectionRef, where('nom', '==', nom)); // Recherche exacte pour l'instant
    const querySnapshot = await getDocs(q);
    const foyers = [];
    querySnapshot.forEach((doc) => {
      foyers.push({ id: doc.id, ...doc.data() });
    });
    return foyers;
  } catch (error) {
    console.error("Erreur lors de la recherche des foyers:", error);
    throw error;
  }
};
