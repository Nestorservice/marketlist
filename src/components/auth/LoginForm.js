// src/components/auth/LoginForm.js
import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useAuth } from '../../contexts/AuthContext';
import InputField from '../common/InputField'; // Importe le composant InputField

function LoginForm() {
  const { auth } = useAuth(); // Récupère l'instance auth du contexte
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!auth) {
      setMessage("Firebase Auth non initialisé.");
      return;
    }
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setMessage('Connexion réussie !');
      setEmail('');
      setPassword('');
    } catch (error) {
      console.error("Erreur de connexion:", error);
      setMessage(`Erreur de connexion: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSignIn} className="space-y-4">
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
        {loading ? 'Connexion en cours...' : 'Connexion'}
      </button>
    </form>
  );
}

export default LoginForm;
