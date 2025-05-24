// src/components/common/Button.js
import React from 'react';

function Button({ children, onClick, type = 'button', className = '', disabled = false }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`py-3 px-6 font-bold rounded-xl shadow-md transition duration-300 ease-in-out transform hover:scale-105 ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;
