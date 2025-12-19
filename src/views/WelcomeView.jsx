import React, { useState } from 'react';
import '../styles/components.css';

export default function WelcomeView({ onStart }) {
    const [input, setInput] = useState('');

    return (
        <div className="container">
            <h1 style={{
                fontSize: '3rem',
                color: 'var(--color-accent)',
                textShadow: '4px 4px var(--color-primary)',
                textAlign: 'center',
                marginBottom: '2rem'
            }}>
                PIXEL QUIZ
            </h1>

            <div className="pixel-box" style={{ width: '100%', maxWidth: '500px', textAlign: 'center' }}>
                <p style={{ marginBottom: '1rem' }}>INSERT ID TO START</p>
                <input
                    type="text"
                    className="pixel-input"
                    placeholder="PLAYER ID"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    style={{ marginBottom: '2rem', textAlign: 'center' }}
                    autoFocus
                />

                <button
                    className="pixel-btn"
                    style={{ width: '100%' }}
                    onClick={() => onStart(input)}
                >
                    &gt; PRESS START
                </button>
            </div>

            <div style={{ marginTop: '2rem', fontSize: '0.8rem', color: '#666' }}>
                © 2025 PIXEL CORP
            </div>
        </div>
    );
}
