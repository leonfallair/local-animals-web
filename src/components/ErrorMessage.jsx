import React from 'react';
import './ErrorMessage.css';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="error-container">
      <div className="error-icon">❌</div>
      <h3 className="error-title">Ups, etwas ist schiefgelaufen!</h3>
      <p className="error-message">{message}</p>
      {onRetry && (
        <button className="retry-button" onClick={onRetry}>
          🔄 Erneut versuchen
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
