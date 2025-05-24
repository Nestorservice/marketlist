// src/components/auth/LoginForm.js
import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useAuth } from '../../contexts/AuthContext';
import InputField from '../common/InputField';
import Button from '../common/Button';

function LoginForm() {
  const { auth } = useAuth();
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
        {loading ? 'Connexion en cours...' : 'Connexion'}
      </Button>
    </form>
  );
}

export default LoginForm;
