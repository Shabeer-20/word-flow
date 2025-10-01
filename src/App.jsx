import React, { useState, useEffect } from 'react';
import { languages } from './data/languages.js';
import Header from './components/Header';
import Auth from './components/Auth';
import LanguageSelector from './components/LanguageSelector';
import About from './components/About';
import DailyTask from './components/DailyTask';
import LanguageSelection from './components/LanguageSelection';
import AlphabetLesson from './components/AlphabetLesson';
import WordLesson from './components/WordLesson';
import SentenceLesson from './components/SentenceLesson';
import Quiz from './components/Quiz';
import Welcome from './components/Welcome';
import Footer from './components/Footer';
import "./App.css";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [selectedLangId, setSelectedLangId] = useState(null);
  const [page, setPage] = useState('lessons'); // 'lessons', 'about', or 'translator'
  const [showDailyTask, setShowDailyTask] = useState(false);
  const [quizOpen, setQuizOpen] = useState({ open: false, type: 'alphabet' });

  const selectedLang = languages.find(l => l.id === selectedLangId);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setShowWelcome(true);
    setTimeout(() => {
      setShowWelcome(false);
    }, 2500); // Show welcome for 2.5 seconds
  };

  const handleLogout = () => {
    setSelectedLangId(null);
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <Auth onLogin={handleLogin} />;
  }

  if (showWelcome) {
    return <Welcome />;
  }

  if (!selectedLangId) {
    return (
      <LanguageSelection languages={languages} onSelectLanguage={setSelectedLangId} />
    );
  }

  const openQuiz = (type) => {
    setQuizOpen({ open: true, type });
  };

  const closeQuiz = () => {
    setQuizOpen({ open: false, type: '' });
  };

  return (
    <div className="app">
      <Header
        onLogout={handleLogout}
        onSelectLanguage={setSelectedLangId}
        onNavigate={setPage}
        onShowDailyTask={() => setShowDailyTask(true)}
      />

      {page === 'lessons' && (
        <main>
          <section className="panel">
            <h2>Alphabet Lesson</h2>
            <AlphabetLesson lang={selectedLang} />
            <div className="controls" style={{ marginTop: 10 }}>
              <button className="btn" onClick={() => openQuiz('alphabet')}>Take Alphabet Quiz</button>
            </div>
          </section>

          <section className="panel">
            <h2>Word Lesson</h2>
            <WordLesson lang={selectedLang} />
            <div className="controls" style={{ marginTop: 10 }}>
              <button className="btn" onClick={() => openQuiz('word')}>Take Word Quiz</button>
            </div>
          </section>

          <section className="panel">
            <h2>Sentence Lesson</h2>
            <SentenceLesson lang={selectedLang} />
            <div className="controls" style={{ marginTop: 10 }}>
              <button className="btn" onClick={() => openQuiz('sentence')}>Take Sentence Quiz</button>
            </div>
          </section>
        </main>
      )}

      {page === 'about' && <About />}

      {page === 'translator' && <Translator />}

      {showDailyTask && (
        <DailyTask lang={selectedLang} onClose={() => setShowDailyTask(false)} />
      )}

      <Footer />

      {quizOpen.open && (
        <Quiz lang={selectedLang} type={quizOpen.type} onClose={closeQuiz} />
      )}
    </div>
  );
}
