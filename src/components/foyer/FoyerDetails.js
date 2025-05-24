// src/components/foyer/FoyerDetails.js
import React, { useState } from 'react';
import InputField from '../common/InputField';
import Button from '../common/Button';
import { useAuth } from '../../contexts/AuthContext';
import { useFoyer } from '../../contexts/FoyerContext';
import { addFoyerMember, removeFoyerMember, updateUserFoyerId } from '../../services/firestore';
import { generateUUID } from '../../utils/helpers';

function FoyerDetails() {
  const { user } = useAuth();
  const { currentFoyer } = useFoyer();
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberSex, setNewMemberSex] = useState('');
  const [newMemberAge, setNewMemberAge] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Fonction pour ajouter un nouveau membre
  const handleAddMember = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!currentFoyer || !user || !user.uid) {
      setMessage("Erreur: Foyer non chargé ou utilisateur non connecté.");
      return;
    }
    if (!newMemberName.trim() || !newMemberSex || !newMemberAge) {
      setMessage("Veuillez renseigner le nom, le sexe et l'âge du nouveau membre.");
      return;
    }

    setLoading(true);
    try {
      const newMember = {
        id: generateUUID(),
        nom: newMemberName.trim(),
        sexe: newMemberSex,
        âge: parseInt(newMemberAge, 10),
      };
      await addFoyerMember(currentFoyer.id, newMember);
      setMessage("Membre ajouté avec succès !");
      setNewMemberName('');
      setNewMemberSex('');
      setNewMemberAge('');
    } catch (error) {
      console.error("Erreur lors de l'ajout du membre:", error);
      setMessage(`Erreur lors de l'ajout du membre: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Fonction pour quitter le foyer
  const handleLeaveFoyer = async () => {
    setMessage('');
    if (!currentFoyer || !user || !user.uid) {
      setMessage("Erreur: Foyer non chargé ou utilisateur non connecté.");
      return;
    }

    setLoading(true);
    try {
      // Pour quitter, nous allons simplement délier l'utilisateur de son foyerId.
      // La suppression du membre du tableau 'membres' du foyer est une étape distincte
      // qui pourrait être gérée par le propriétaire ou une logique plus complexe.
      await updateUserFoyerId(user.uid, null);
      setMessage("Vous avez quitté le foyer avec succès.");
      // Le FoyerContext va automatiquement réagir à la mise à jour du foyerId de l'utilisateur
    } catch (error) {
      console.error("Erreur lors de la déconnexion du foyer:", error);
      setMessage(`Erreur lors de la déconnexion du foyer: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  if (!currentFoyer) {
    return <p className="text-lg text-gray-700">Aucun foyer sélectionné ou chargé.</p>;
  }

  const isOwner = user?.uid === currentFoyer.id_proprietaire;

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 text-gray-800 text-left">
      <h3 className="text-2xl font-bold mb-4 text-green-700">Détails du Foyer : {currentFoyer.nom}</h3>
      {message && <p className="text-red-500 text-sm mb-4">{message}</p>}

      <p className="text-lg mb-2">
        ID du Foyer: <span className="font-mono break-all bg-gray-100 p-1 rounded text-gray-700">{currentFoyer.id}</span>
      </p>
      <p className="text-md mb-4">
        Propriétaire: <span className="font-semibold">{currentFoyer.id_proprietaire === user?.uid ? 'Vous' : currentFoyer.id_proprietaire}</span>
      </p>

      <h4 className="text-xl font-semibold mb-3 text-green-700">Membres du Foyer :</h4>
      {currentFoyer.membres && currentFoyer.membres.length > 0 ? (
        <ul className="list-disc list-inside ml-4 space-y-1">
          {currentFoyer.membres.map((member) => (
            <li key={member.id} className="text-md text-gray-700">
              {member.nom} ({member.sexe}, {member.âge} ans)
              {/* Option pour supprimer un membre si l'utilisateur est le propriétaire */}
              {isOwner && member.id !== user.memberIdInFoyer && ( // Ne pas permettre au propriétaire de se supprimer via ce bouton
                <Button
                  onClick={async () => {
                    setLoading(true);
                    try {
                      await removeFoyerMember(currentFoyer.id, member);
                      setMessage(`Membre ${member.nom} supprimé.`);
                    } catch (err) {
                      console.error("Erreur suppression membre:", err);
                      setMessage(`Erreur suppression membre: ${err.message}`);
                    } finally {
                      setLoading(false);
                    }
                  }}
                  className="ml-4 bg-red-500 hover:bg-red-600 text-white px-2 py-1 text-xs rounded-md"
                  disabled={loading}
                >
                  Supprimer
                </Button>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-600">Aucun membre enregistré pour ce foyer.</p>
      )}

      {isOwner && (
        <div className="mt-6 border-t border-gray-200 pt-6">
          <h4 className="text-xl font-semibold mb-3 text-green-700">Ajouter un Nouveau Membre :</h4>
          <form onSubmit={handleAddMember} className="space-y-3">
            <InputField
              placeholder="Nom du nouveau membre"
              value={newMemberName}
              onChange={(e) => setNewMemberName(e.target.value)}
              required
              className="bg-white text-gray-800 placeholder-gray-400 border border-gray-300 focus:ring-green-500 focus:border-green-500"
            />
            <select
              value={newMemberSex}
              onChange={(e) => setNewMemberSex(e.target.value)}
              required
              className="w-full p-3 rounded-lg bg-white text-gray-800 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 transition duration-200"
            >
              <option value="" disabled>Sélectionnez le sexe</option>
              <option value="Homme">Homme</option>
              <option value="Femme">Femme</option>
              <option value="Autre">Autre</option>
            </select>
            <InputField
              type="number"
              placeholder="Âge du nouveau membre"
              value={newMemberAge}
              onChange={(e) => setNewMemberAge(e.target.value)}
              required
              min="0"
              className="bg-white text-gray-800 placeholder-gray-400 border border-gray-300 focus:ring-green-500 focus:border-green-500"
            />
            <Button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white"
              disabled={loading}
            >
              {loading ? 'Ajout en cours...' : 'Ajouter Membre'}
            </Button>
          </form>
        </div>
      )}

      <Button
        onClick={handleLeaveFoyer}
        className="w-full mt-8 bg-orange-600 hover:bg-orange-700 text-white"
        disabled={loading}
      >
        {loading ? 'Quitter le foyer...' : 'Quitter le Foyer'}
      </Button>
    </div>
  );
}

export default FoyerDetails;
