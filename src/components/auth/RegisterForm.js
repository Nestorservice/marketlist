// src/components/auth/RegisterForm.js
import React, { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useAuth } from '../../contexts/AuthContext';
import { db, appId } from '../../services/firebase';
import InputField from '../common/InputField';
import Button from '../common/Button';

function RegisterForm() {
  const { auth } = useAuth();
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
      {message && <p className="text-red-500 text-sm mb-4">{message}</p>}
      <InputField
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="bg-gray-50 text-gray-800 placeholder-gray-400 border border-gray-300 focus:ring-green-500 focus:border-green-500"
      />
      <InputField
        type="password"
        placeholder="Mot de passe"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        className="bg-gray-50 text-gray-800 placeholder-gray-400 border border-gray-300 focus:ring-green-500 focus:border-green-500"
      />
      <Button
        type="submit"
        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-lg"
        disabled={loading}
      >
        {loading ? 'Inscription en cours...' : 'Inscription'}
      </Button>
    </form>
  );
}

export default RegisterForm;
