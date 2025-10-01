import React from 'react';
import TTS from '../utils/tts';

export default function WordLesson({ lang }) {
  const speakWord = (word) => {
    // Use the TTS utility to speak the word with the correct language code
    TTS.speak(word, lang.tts);
  };

  return (
    <section className="lesson">
      <h2>Words — {lang.name}</h2>
      <p className="muted">Click a word to hear its pronunciation.</p>
      <div className="alphabet-grid">
        {lang.words.map((word, idx) => (
          <button key={idx} className="letter" onClick={() => speakWord(word)}>
            {word}
          </button>
        ))}
      </div>
    </section>
  );
}
