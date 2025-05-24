// src/pages/AuthPage.js
import React, { useState } from 'react';
import LoginForm from '../components/auth/LoginForm';
import RegisterForm from '../components/auth/RegisterForm';

function AuthPage() {
  const [showLogin, setShowLogin] = useState(true); // Gère l'affichage entre connexion et inscription

  return (
    <div className="bg-white bg-opacity-10 backdrop-filter backdrop-blur-lg rounded-2xl shadow-2xl p-8 max-w-md w-full text-center border border-white border-opacity-20">
      <h1 className="text-4xl font-extrabold mb-6 text-white drop-shadow-lg">
        Gestionnaire de Repas
      </h1>

      {showLogin ? <LoginForm /> : <RegisterForm />}

      <button
        onClick={() => setShowLogin(!showLogin)}
        className="w-full py-3 px-6 bg-green-700 hover:bg-green-800 text-white font-bold rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105 mt-4"
      >
        {showLogin ? "Pas de compte ? S'inscrire" : "Déjà un compte ? Se connecter"}
      </button>

      <footer className="mt-10 text-sm opacity-70">
        Propulsé par React et Firebase
      </footer>
    </div>
  );
}

export default AuthPage;
