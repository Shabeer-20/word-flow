// src/components/AlphabetLesson.jsx (update imports)
import React from 'react';
import TTS from '../utils/tts';

export default function AlphabetLesson({ lang }) {
  const play = async (letter) => {
    try {
      // ensure voices are initialized on first user click
      await TTS.init();
      await TTS.speak(letter, lang.tts || 'en-US', { rate: 0.9 });
    } catch (e) {
      console.error('TTS error:', e);
    }
  };

  return (
    <section className="lesson">
      <h2>Alphabet — {lang.name}</h2>
      <p className="muted">Click a letter to hear its pronunciation.</p>

      <div className="alphabet-grid">
        {lang.alphabet.map((l, i) => (
          <button key={i} className="letter" onClick={() => play(l)}>
            {l}
          </button>
        ))}
      </div>
    </section>
  );
}
