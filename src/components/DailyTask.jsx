import React, { useState, useEffect } from 'react';
import TTS from '../utils/tts';

export default function DailyTask({ lang, onClose }) {
  const [day, setDay] = useState(1);
  const [showTranslation, setShowTranslation] = useState(false);

  useEffect(() => {
    // In a real app, you'd save the start date and calculate the current day.
    // We will use localStorage to persist the user's progress.
    const startDate = localStorage.getItem(`dailyTaskStartDate_${lang.id}`);
    if (startDate) {
      const start = new Date(startDate);
      const today = new Date();
      const diffTime = Math.abs(today - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setDay(Math.min(30, diffDays));
    } else {
      localStorage.setItem(`dailyTaskStartDate_${lang.id}`, new Date().toISOString());
    }
  }, [lang.id]);

  const sentenceIndex = (day - 1) * 2;
  const sentencesForToday = lang.dailyTasks?.slice(sentenceIndex, sentenceIndex + 2) || [];
  const translationsForToday = lang.dailyTasksTranslations?.slice(sentenceIndex, sentenceIndex + 2) || [];

  const speakSentence = (sentence) => {
    TTS.speak(sentence, lang.tts);
  };

  return (
    <div className="daily-task-container">
      <div className="daily-task-header">
        <h2>Daily Task: Day {day}</h2>
        <button onClick={onClose} className="btn ghost small">Close</button>
      </div>
      <p>Practice these two sentences today to master {lang.name}!</p>
      <div className="controls" style={{ marginBottom: 16 }}>
        <button className="btn" onClick={() => setShowTranslation(!showTranslation)}>
          {showTranslation ? 'Hide Translation' : 'Show Translation'}
        </button>
      </div>
      {sentencesForToday.map((sentence, index) => (
        <div key={index} className="panel sentence-panel" onClick={() => speakSentence(sentence)} style={{ cursor: 'pointer' }}>
          <p className="sentence-text">{sentence}</p>
          {showTranslation && (
            <p className="muted translation-text" style={{ marginTop: '5px', fontSize: '14px' }}>
              {translationsForToday[index]}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}