// src/components/foyer/JoinFoyerForm.js
import React, { useState } from 'react';
import InputField from '../common/InputField';
import Button from '../common/Button';
import { useAuth } from '../../contexts/AuthContext';
import { getFoyer, updateUserFoyerId, addFoyerMember } from '../../services/firestore';
import { generateUUID } from '../../utils/helpers';

function JoinFoyerForm({ onFoyerJoined }) {
  const { user } = useAuth();
  const [foyerIdToJoin, setFoyerIdToJoin] = useState('');
  const [memberName, setMemberName] = useState('');
  const [memberSex, setMemberSex] = useState('');
  const [memberAge, setMemberAge] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleJoinFoyer = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!user || !user.uid) {
      setMessage("Vous devez être connecté pour rejoindre un foyer.");
      return;
    }
    if (!foyerIdToJoin.trim()) {
      setMessage("Veuillez entrer l'ID du foyer.");
      return;
    }
    if (!memberName.trim() || !memberSex || !memberAge) {
      setMessage("Veuillez renseigner votre nom, sexe et âge pour rejoindre le foyer.");
      return;
    }

    setLoading(true);
    try {
      const foyer = await getFoyer(foyerIdToJoin.trim());
      if (!foyer) {
        setMessage("Aucun foyer trouvé avec cet ID.");
        return;
      }

      const newMember = {
        id: generateUUID(),
        nom: memberName.trim(),
        sexe: memberSex,
        âge: parseInt(memberAge, 10),
      };
      await addFoyerMember(foyerIdToJoin.trim(), newMember);
      await updateUserFoyerId(user.uid, foyerIdToJoin.trim());

      setMessage(`Vous avez rejoint le foyer "${foyer.nom}" avec succès !`);
      setFoyerIdToJoin('');
      setMemberName('');
      setMemberSex('');
      setMemberAge('');
      if (onFoyerJoined) {
        onFoyerJoined(foyerIdToJoin.trim());
      }
    } catch (error) {
      console.error("Erreur lors de la jointure du foyer:", error);
      setMessage(`Erreur lors de la jointure du foyer: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 p-6 rounded-xl shadow-inner border border-gray-200 mt-6 text-gray-800">
      <h3 className="text-xl font-bold mb-4 text-green-700">Rejoindre un Foyer Existant</h3>
      <form onSubmit={handleJoinFoyer} className="space-y-4">
        {message && <p className="text-red-500 text-sm">{message}</p>}
        <InputField
          placeholder="ID du Foyer à rejoindre"
          value={foyerIdToJoin}
          onChange={(e) => setFoyerIdToJoin(e.target.value)}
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
          className="w-full bg-purple-600 hover:bg-purple-700 text-white"
          disabled={loading}
        >
          {loading ? 'Jointure en cours...' : 'Rejoindre le Foyer'}
        </Button>
      </form>
    </div>
  );
}

export default JoinFoyerForm;
