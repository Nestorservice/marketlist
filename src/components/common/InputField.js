// src/components/common/InputField.js
import React from 'react';

function InputField({ type = 'text', placeholder, value, onChange, required = false, className = '' }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      className={`w-full p-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 transition duration-200 ${className}`}
    />
  );
}

export default InputField;
