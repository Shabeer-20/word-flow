import React from 'react';

const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');

export default function Alphabet({ language }) {
  const playSound = (letter) => {
    // Make sure you have the sound files in public/sounds/{language}/{letter}.mp3
    // e.g., public/sounds/en/a.mp3
    const sound = new Audio(`/sounds/${language}/${letter}.mp3`);
    sound.play().catch(e => console.error("Failed to play sound:", e));
  };

  return (
    <div className="alphabet-container">
      <h2>{language.toUpperCase()} Alphabet Pronunciation</h2>
      <div className="alphabet-grid">
        {alphabet.map((letter) => (
          <button
            key={letter}
            className="letter"
            onClick={() => playSound(letter)}
          >
            {letter.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}