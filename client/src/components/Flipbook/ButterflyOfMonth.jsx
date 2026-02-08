import React from 'react';

function ButterflyOfMonth({ studentName, badgeTitle, quote, sparkle = true, voiceUrl }) {
  return (
    <div className="butterfly-month" style={{
      padding: '2rem',
      textAlign: 'center',
      background: sparkle ? 'radial-gradient(circle, #fdf6ff, #e0c3fc)' : '#fff',
      borderRadius: '20px',
      boxShadow: sparkle ? '0 0 30px rgba(200, 100, 255, 0.3)' : '0 0 10px rgba(0,0,0,0.1)',
      fontFamily: 'Quicksand, sans-serif'
    }}>
      <h2>🌟 Butterfly of the Month 🌟</h2>
      <h3>{studentName} — {badgeTitle}</h3>
      <blockquote style={{ fontStyle: 'italic', marginTop: '1rem' }}>
        “{quote}”
      </blockquote>
      {voiceUrl && (
        <audio controls src={voiceUrl} style={{ marginTop: '1rem' }}>
          Your browser does not support the audio element.
        </audio>
      )}
    </div>
  );
}

export default ButterflyOfMonth;
Exclusive Non Exclusive Belong to Alicia C Lacy (c)
