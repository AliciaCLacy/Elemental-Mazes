import React from 'react';

function FinalPage({ childName }) {
  return (
    <div className="final-page" style={{
      textAlign: 'center',
      padding: '3rem',
      background: 'linear-gradient(to top, lavender, white)',
      borderRadius: '20px',
      boxShadow: '0 0 30px rgba(0,0,0,0.1)',
      fontFamily: 'Quicksand, sans-serif'
    }}>
      <h1 style={{ fontSize: '2.5rem', color: '#444' }}>
        You are seen, {childName}.
      </h1>
      <div style={{ marginTop: '2rem', animation: 'liftWings 3s ease-in-out infinite' }}>
        🦋🦋🦋
      </div>
      <button style={{
        marginTop: '2rem',
        padding: '1rem 2rem',
        fontSize: '1rem',
        borderRadius: '10px',
        backgroundColor: '#fff',
        border: '2px solid lavender',
        cursor: 'pointer'
      }}>
        Print My Flipbook
      </button>
    </div>
  );
}

export default FinalPage;
Exclusive Non Exclusive Belong to Alicia C Lacy (c)
