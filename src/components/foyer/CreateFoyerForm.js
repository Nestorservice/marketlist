// src/components/foyer/CreateFoyerForm.js
import React, { useState } from 'react';
import InputField from '../common/InputField';
import Button from '../common/Button';
import { useAuth } from '../../contexts/AuthContext';
import { createFoyer, updateUserFoyerId } from '../../services/firestore'; // addFoyerMember n'est pas nécessaire ici car on l'ajoute directement
import { generateUUID } from '../../utils/helpers';

function CreateFoyerForm({ onFoyerCreated }) {
  const { user } = useAuth();
  const [foyerName, setFoyerName] = useState('');
  const [memberName, setMemberName] = useState('');
  const [memberSex, setMemberSex] = useState('');
  const [memberAge, setMemberAge] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreateFoyer = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!user || !user.uid) {
      setMessage("Vous devez être connecté pour créer un foyer.");
      return;
    }
    if (!foyerName.trim()) {
      setMessage("Le nom du foyer ne peut pas être vide.");
      return;
    }
    if (!memberName.trim() || !memberSex || !memberAge) {
      setMessage("Veuillez renseigner le nom, le sexe et l'âge du premier membre.");
      return;
    }

    setLoading(true);
    try {
      const firstMember = {
        id: generateUUID(),
        nom: memberName.trim(),
        sexe: memberSex,
        âge: parseInt(memberAge, 10),
      };

      const newFoyerId = await createFoyer(foyerName.trim(), user.uid, [firstMember]);
      await updateUserFoyerId(user.uid, newFoyerId);

      setMessage(`Foyer "${foyerName}" créé avec succès !`);
      setFoyerName('');
      setMemberName('');
      setMemberSex('');
      setMemberAge('');
      if (onFoyerCreated) {
        onFoyerCreated(newFoyerId);
      }
    } catch (error) {
      console.error("Erreur lors de la création du foyer:", error);
      setMessage(`Erreur lors de la création du foyer: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 p-6 rounded-xl shadow-inner border border-gray-200 mt-6 text-gray-800">
      <h3 className="text-xl font-bold mb-4 text-green-700">Créer un Nouveau Foyer</h3>
      <form onSubmit={handleCreateFoyer} className="space-y-4">
        {message && <p className="text-red-500 text-sm">{message}</p>}
        <InputField
          placeholder="Nom du Foyer (ex: Famille Dupont)"
          value={foyerName}
          onChange={(e) => setFoyerName(e.target.value)}
          required
          className="bg-white text-gray-800 placeholder-gray-400 border border-gray-300 focus:ring-green-500 focus:border-green-500"
        />
        <p className="text-lg font-semibold mt-6 mb-2 text-green-700">Votre profil de membre dans ce foyer :</p>
        <InputField
          placeholder="Votre Nom (ex: Jean Dupont)"
          value={memberName}
          onChange={(e) => setMemberName(e.target.value)}
          required
          className="bg-white text-gray-800 placeholder-gray-400 border border-gray-300 focus:ring-green-500 focus:border-green-500"
        />
        <select
          value={memberSex}
          onChange={(e) => setMemberSex(e.target.value)}
          required
          className="w-full p-3 rounded-lg bg-white text-gray-800 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 transition duration-200"
        >
          <option value="" disabled>Sélectionnez votre sexe</option>
          <option value="Homme">Homme</option>
          <option value="Femme">Femme</option>
          <option value="Autre">Autre</option>
        </select>
        <InputField
          type="number"
          placeholder="Votre Âge"
          value={memberAge}
          onChange={(e) => setMemberAge(e.target.value)}
          required
          min="0"
          className="bg-white text-gray-800 placeholder-gray-400 border border-gray-300 focus:ring-green-500 focus:border-green-500"
        />
        <Button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white"
          disabled={loading}
        >
          {loading ? 'Création en cours...' : 'Créer le Foyer'}
        </Button>
      </form>
    </div>
  );
}

export default CreateFoyerForm;
