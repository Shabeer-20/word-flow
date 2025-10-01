// src/components/Quiz.jsx
import React, { useEffect, useMemo, useState } from "react";

/**
 * Improved Quiz component:
 * Props:
 *  - lang: language object (from languages.js)
 *  - type: "alphabet" | "word" | "sentence"
 *  - onClose: callback to close the modal
 *
 * Behavior:
 *  - One question shown at a time
 *  - Unique options guaranteed
 *  - Audio playback for alphabet & word types via SpeechSynthesis (lang.tts is used)
 *  - Immediate feedback per question and final score screen
 */

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// sample n distinct items from arr excluding 'exclude' (can be single value or array)
function sampleDistinct(arr, n, exclude = []) {
  const excludeSet = new Set(Array.isArray(exclude) ? exclude : [exclude]);
  const pool = arr.filter((x) => !excludeSet.has(x));
  return shuffle(pool).slice(0, Math.max(0, Math.min(n, pool.length)));
}

export default function Quiz({ lang, type = "alphabet", onClose }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answered, setAnswered] = useState(false);
  const QUESTIONS = 6; // number of questions per quiz session

  // Build a pool of possible items depending on type
  const pool = useMemo(() => {
    if (!lang) return [];
    if (type === "alphabet") return lang.alphabet || [];
    if (type === "word") return lang.words || [];
    if (type === "sentence") return lang.sentences || [];
    return [];
  }, [lang, type]);

  // Build question list (list of correct answers). Keep it stable for session.
  const questions = useMemo(() => {
    if (!pool.length) return [];
    const q = [];
    const choosePool = shuffle(pool);
    // if pool smaller than QUESTIONS, we may repeat but avoid immediate duplicates
    for (let i = 0; i < QUESTIONS; i++) {
      q.push(choosePool[i % choosePool.length]);
    }
    return q;
  }, [pool]);

  // create voice for TTS if needed
  const speakText = (text) => {
    if (!("speechSynthesis" in window)) return;
    const utterance = new SpeechSynthesisUtterance(text);
    // try to pick a voice matching lang.tts if available
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang.toLowerCase().startsWith(lang.tts?.toLowerCase()));
    if (voice) {
      utterance.voice = voice;
    } else if (lang.tts) {
      const match = voices.find((v) => v.lang.toLowerCase().startsWith(lang.tts.toLowerCase().slice(0, 2)));
      if (match) utterance.voice = match;
    }
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    // reset state when quiz type or lang changes
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setShowResult(false);
    setAnswered(false);
  }, [type, lang]);

  if (!lang) {
    return (
      <div className="modal">
        <div className="modal-body">
          <p>No language selected — select a language first.</p>
          <div style={{ marginTop: 12 }}>
            <button className="btn" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    );
  }

  if (!questions.length) {
    return (
      <div className="modal">
        <div className="modal-body">
          <p>Not enough data for this quiz.</p>
          <p className="muted">Make sure the language has enough alphabet/words/sentences.</p>
          <div style={{ marginTop: 12 }}>
            <button className="btn" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    );
  }

  // prepare options for the current question (unique)
  const getOptions = (correct) => {
    // number of choices
    const CHOICES = 4;
    const distractors = sampleDistinct(pool, CHOICES - 1, correct);
    const opts = shuffle([correct, ...distractors]);
    return opts;
  };

  const correctAnswer = questions[current];
  const options = getOptions(correctAnswer);

  const handleSelect = (opt) => {
    if (answered) return; // prevent changing after answering
    setSelected(opt);
    setAnswered(true);

    const correct = opt === correctAnswer;
    if (correct) setScore((s) => s + 1);

    // auto speak feedback for learning (optional)
    if (!correct) {
      // speak correct answer after 700ms so UX is clearer
      setTimeout(() => speakText(correctAnswer), 700);
    }
  };

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      setShowResult(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  const handleReplay = () => {
    // replay prompt audio for alphabet & word
    if (type === "alphabet" || type === "word") {
      speakText(correctAnswer);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setShowResult(false);
    setAnswered(false);
  };

  // Render UI for each type
  const renderPrompt = () => {
    if (type === "alphabet") {
      return (
        <>
          <p className="muted">Listen and pick the correct letter.</p>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div className="big-chip" onClick={() => speakText(correctAnswer)} style={{ cursor: "pointer" }}>
              ▶ Listen
            </div>
            <div className="muted">Letter audio: {lang.name}</div>
          </div>
        </>
      );
    }

    if (type === "word") {
      return (
        <>
          <p className="muted">Listen to the word and choose the matching option.</p>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button className="btn" onClick={() => speakText(correctAnswer)}>Play Word</button>
            <button className="btn ghost" onClick={() => speakText(correctAnswer)}>Replay</button>
          </div>
        </>
      );
    }

    // sentence: show translation as prompt
    if (type === "sentence") {
      // prefer translations array if present
      const idx = lang.sentences.indexOf(correctAnswer);
      const translation = (lang.translations && lang.translations[idx]) || "Choose the sentence that matches this translation.";
      return (
        <>
          <p className="muted">Which sentence matches this translation?</p>
          <div className="panel" style={{ background: "#fafafa", padding: 12 }}>
            <strong>{translation}</strong>
          </div>
        </>
      );
    }

    return null;
  };

  return (
    <div className="modal" role="dialog" aria-modal="true">
      <div className="modal-body" style={{ maxWidth: 760 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ margin: 0 }}>{type.charAt(0).toUpperCase() + type.slice(1)} Quiz — {lang.name}</h3>
          <div>
            <small className="muted">Q {current + 1} / {questions.length}</small>
          </div>
        </div>

        <div style={{ marginTop: 12 }}>{renderPrompt()}</div>

        <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
          {options.map((opt, i) => {
            // Determine button state (neutral / correct / wrong)
            let className = "opt btn";
            const isCorrect = opt === correctAnswer;
            const isSelected = selected === opt;
            if (answered) {
              if (isCorrect) className += " correct";
              else if (isSelected && !isCorrect) className += " wrong";
              else className += " disabled";
            } else {
              if (isSelected) className += " selected";
            }

            // For alphabet & word show option text. For sentences may be longer.
            return (
              <button
                key={i}
                className={className}
                onClick={() => {
                  // For alphabet & word we'll automatically play the option when selected (optional)
                  handleSelect(opt);
                }}
                style={{ textAlign: "left", padding: 12 }}
                disabled={answered}
              >
                {type === "alphabet" ? (
                  <span style={{ fontSize: 20, fontWeight: 600 }}>{opt}</span>
                ) : (
                  <span>{opt}</span>
                )}
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: 14, display: "flex", gap: 8, alignItems: "center" }}>
          {!answered && (type === "alphabet" || type === "word") && (
            <button className="btn ghost" onClick={handleReplay}>Play prompt</button>
          )}

          {answered && (
            <div style={{ display: "flex", gap: 8 }}>
              <div className="muted" style={{ alignSelf: "center" }}>
                {selected === correctAnswer ? (
                  <strong>Correct ✅</strong>
                ) : (
                  <span>Incorrect — Correct: <strong>{correctAnswer}</strong></span>
                )}
              </div>
              <button className="btn" onClick={handleNext}>Next</button>
            </div>
          )}

          {!answered && (
            <div style={{ marginLeft: "auto" }}>
              <button className="btn ghost" onClick={onClose}>Close</button>
            </div>
          )}
        </div>

        {showResult && (
          <div style={{ marginTop: 18 }}>
            <div className="panel">
              <h4>Quiz Completed</h4>
              <p>Your score: <strong>{score}</strong> / {questions.length}</p>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn" onClick={handleRestart}>Restart</button>
                <button className="btn ghost" onClick={onClose}>Close</button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        /* small local styles to match your app classes */
        .modal { position: fixed; inset: 0; display:flex; align-items:center; justify-content:center; padding:20px; z-index:50; }
        .modal-body { background: white; border-radius:8px; box-shadow: 0 8px 30px rgba(0,0,0,0.12); padding:18px; width:100%; max-width:760px; }
        .opt { border:1px solid #e6e6e6; background: #fff; border-radius:8px; cursor:pointer; }
        .opt.selected { box-shadow: 0 0 0 3px rgba(0,120,212,0.06); }
        .opt.correct { background: #e6ffed; border-color: #7ad391; color: #0b6b2f; }
        .opt.wrong { background: #ffecec; border-color: #e28a8a; color: #8a1919; }
        .opt.disabled { opacity: 0.7; pointer-events: none; }
        .big-chip { padding: 12px 18px; border-radius: 10px; border: 1px dashed #ccc; }
        .muted { color: #666; }
        .btn { padding: 8px 12px; border-radius: 8px; border: none; background: #1f7cf6; color: white; cursor:pointer; }
        .btn.ghost { background: transparent; color: #333; border: 1px solid #ddd; }
      `}</style>
    </div>
  );
}
