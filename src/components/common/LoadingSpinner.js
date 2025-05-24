// src/components/common/LoadingSpinner.js
import React from 'react';

function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center text-green-700">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700 mb-4"></div>
      <p className="text-lg">Chargement...</p>
    </div>
  );
}

export default LoadingSpinner;
