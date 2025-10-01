import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {currentYear} WordFlow. All rights reserved.</p>
        <p>Built with ❤️ for language learners everywhere.</p>
        <div className="footer-links">
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
          <a href="/privacy">Privacy Policy</a>
        </div>
        <div className="social-links">
          {/* Replace with your actual social media links */}
          <a href="https://twitter.com/wordflow" target="_blank" rel="noopener noreferrer">Twitter</a>
          <a href="https://facebook.com/wordflow" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="https://instagram.com/wordflow" target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
      </div>
    </footer>
  );
}
