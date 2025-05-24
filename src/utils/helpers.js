// src/utils/helpers.js

/**
 * Génère un identifiant unique universel (UUID) v4.
 * @returns {string} Un UUID unique.
 */
export const generateUUID = () => {
  return crypto.randomUUID();
};
