import React from 'react';

export default function Header({ onLogout, onSelectLanguage, onNavigate, onShowDailyTask }) {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="logo">
          <h1>WORD FLOW 🌏</h1>
        </div>
        <nav className="main-nav">
          <button onClick={() => onNavigate('lessons')}>Lessons</button>
          <button onClick={onShowDailyTask}>Daily Task</button>
          <button onClick={() => onNavigate('about')}>About Us</button>
        </nav>
        <div className="header-actions">
          <button onClick={() => onSelectLanguage(null)} className="btn ghost">
            Change Language
          </button>
          <button onClick={onLogout} className="btn ghost logout-btn">Log Out</button>
        </div>
      </div>
    </header>
  );
}
