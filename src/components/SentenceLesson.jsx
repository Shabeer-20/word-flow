import React, { useState } from 'react';
import TTS from '../utils/tts';

export default function SentenceLesson({ lang }) {
  const [showTranslation, setShowTranslation] = useState(false);

  const speakSentence = (sentence) => {
    // Use the TTS utility to speak the sentence with the correct language code
    TTS.speak(sentence, lang.tts);
  };

  return (
    <section className="lesson">
      <h2>Sentences — {lang.name}</h2>
      <p className="muted">Click a sentence to hear it. Show translation if needed.</p>

      <div className="paragraph">
        {lang.sentences.map((sentence, idx) => (
          <p
            key={idx}
            className="letter"
            onClick={() => speakSentence(sentence)}
            style={{ cursor: 'pointer' }}
          >
            {sentence}
          </p>
        ))}
      </div>

      <div className="controls" style={{ marginTop: 10 }}>
        <button className="btn" onClick={() => setShowTranslation(!showTranslation)}>
          {showTranslation ? 'Hide Translation' : 'Show Translation'}
        </button>
      </div>

      {showTranslation && (
        <div className="translation" style={{ marginTop: 10 }}>
          {lang.translations.map((t, idx) => (
            <p key={idx}>{t}</p>
          ))}
        </div>
      )}
    </section>
  );
}
