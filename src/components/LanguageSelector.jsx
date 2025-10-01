import React from 'react';

export default function LanguageSelector({ languages, selectedId, onSelect }) {
  return (
    <section className="panel">
      <h2>Select a Language</h2>
      <div className="lang-list">
        {languages.map(lang => (
          <div
            key={lang.id}
            className={`lang-card ${selectedId === lang.id ? 'active' : ''}`}
            onClick={() => onSelect(lang.id)}
          >
            <h3>{lang.name}</h3>
            <p className="small">Letters: {lang.alphabet.length}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
