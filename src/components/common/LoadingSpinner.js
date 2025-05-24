// src/components/common/LoadingSpinner.js
import React from 'react';

function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center text-white">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mb-4"></div>
      <p className="text-lg">Chargement...</p>
    </div>
  );
}

export default LoadingSpinner;
