import React from 'react';

export default function LanguageSelection({ languages, onSelectLanguage }) {
  return (
    <div className="language-selection-container">
      <div className="language-selection-panel">
        <h2>Which language would you like to learn?</h2>
        <div className="language-grid">
          {languages.map(lang => (
            <div
              key={lang.id}
              className="language-option-card"
              onClick={() => onSelectLanguage(lang.id)}
            >
              {/* You can replace this with an <img> tag for logos */}
              <div className="language-logo-placeholder">{lang.name.slice(0, 2).toUpperCase()}</div>
              <h3>{lang.name}</h3>
              <p>{lang.nativeName}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}