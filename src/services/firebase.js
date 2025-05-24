// src/services/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
//import { getAnalytics } from 'firebase/analytics';

// ======================================================================
// POUR LE DÉVELOPPEMENT LOCAL :
// Remplacez les lignes ci-dessous par votre VRAIE configuration Firebase.
// N'OUBLIEZ PAS DE LES REMETTRE COMME ELLES ÉTAIENT LORSQUE VOUS M'ENVOYEZ LE CODE POUR LE CANVAS !
// ======================================================================
const firebaseConfig = {
  apiKey: "AIzaSyCM8lukWdp-AUu4tbA5YEhkUObwMkyFhT4",         // <-- Remplacez par la valeur de votre apiKey
  authDomain: "marketlist-d3dab.firebaseapp.com", // <-- Remplacez par la valeur de votre authDomain
  projectId: "marketlist-d3dab",   // <-- Remplacez par la valeur de votre projectId
  storageBucket: "marketlist-d3dab.firebasestorage.app", // <-- Remplacez par la valeur de votre storageBucket
  messagingSenderId: "9249745340", // <-- Remplacez par la valeur de votre messagingSenderId
  appId: "1:9249745340:web:63524cc9f47c9b6086a3b9",   // <-- Remplacez par la valeur de votre appId
  measurementId: "G-01X6P9CPX0"
};

// Un ID d'application local arbitraire, car __app_id n'existe pas localement
const appId = 'mon-app-repas-local';

// Laissez à null pour désactiver la connexion automatique par token personnalisé localement
const initialAuthToken = null;
// ======================================================================
// FIN DES MODIFICATIONS POUR LE DÉVELOPPEMENT LOCAL
// ======================================================================


// Initialisation de l'application Firebase
const app = initializeApp(firebaseConfig);

// Obtention des instances des services Firebase
const auth = getAuth(app);
const db = getFirestore(app);
//const analytics = getAnalytics(app);

export { app, auth, db, appId, initialAuthToken};