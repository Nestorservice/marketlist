// src/pages/AuthPage.js
import React, { useState } from 'react';
import LoginForm from '../components/auth/LoginForm';
import RegisterForm from '../components/auth/RegisterForm';

function AuthPage() {
  const [showLogin, setShowLogin] = useState(true); // Gère l'affichage entre connexion et inscription

  return (
    <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full text-center border border-gray-200 text-gray-800">
      <h1 className="text-4xl font-extrabold mb-6 text-green-700 drop-shadow-sm">
        Bienvenue
      </h1>

      {showLogin ? <LoginForm /> : <RegisterForm />}

      <button
        onClick={() => setShowLogin(!showLogin)}
        className="w-full py-3 px-6 bg-green-100 text-green-700 font-bold rounded-xl shadow-md transition duration-300 ease-in-out transform hover:scale-105 hover:bg-green-200 mt-4 border border-green-300"
      >
        {showLogin ? "Pas de compte ? S'inscrire" : "Déjà un compte ? Se connecter"}
      </button>

      <footer className="mt-10 text-sm text-gray-500">
        Propulsé par React et Firebase
      </footer>
    </div>
  );
}

export default AuthPage;
