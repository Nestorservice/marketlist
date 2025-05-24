// src/components/auth/RegisterForm.js
import React, { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useAuth } from '../../contexts/AuthContext';
import { db, appId } from '../../services/firebase'; // Importe db et appId
import InputField from '../common/InputField'; // Importe le composant InputField

function RegisterForm() {
  const { auth } = useAuth(); // Récupère l'instance auth du contexte
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!auth) {
      setMessage("Firebase Auth non initialisé.");
      return;
    }
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      // Créer un document utilisateur dans Firestore
      const userDocRef = doc(db, `artifacts/${appId}/users/${userCredential.user.uid}/userData`, 'profile');
      await setDoc(userDocRef, {
        email: userCredential.user.email,
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        appIdentifier: appId,
        foyerId: null
      });
      setMessage('Inscription réussie ! Vous pouvez maintenant vous connecter.');
      setEmail('');
      setPassword('');
    } catch (error) {
      console.error("Erreur d'inscription:", error);
      setMessage(`Erreur d'inscription: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSignUp} className="space-y-4">
      {message && <p className="text-red-300 text-sm mb-4">{message}</p>}
      <InputField
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <InputField
        type="password"
        placeholder="Mot de passe"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button
        type="submit"
        className="w-full py-3 px-6 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105"
        disabled={loading}
      >
        {loading ? 'Inscription en cours...' : 'Inscription'}
      </button>
    </form>
  );
}

export default RegisterForm;
