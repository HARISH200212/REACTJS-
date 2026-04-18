import React from 'react';
import './Input.css';

const Input = ({ label, type = 'text', placeholder, value, onChange, name, required = false }) => {
  return (
    <div className="input-group">
      <div className="input-container">
        <label className="input-label">
          {label}
          {required && <span className="required">*</span>}
        </label>
        <input
          type={type}
          className="custom-input"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          name={name}
        />
      </div>
    </div>
  );
};

export default Input;
