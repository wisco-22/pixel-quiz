import React from 'react';
import '../styles/components.css';

export default function ResultView({ result, onReset }) {
    if (!result) return null;

    const isWin = result.passed;

    return (
        <div className="container">
            <h1 style={{
                fontSize: '3rem',
                color: isWin ? 'var(--color-success)' : 'var(--color-accent)',
                textAlign: 'center',
                marginBottom: '2rem',
                textShadow: '4px 4px #000'
            }}>
                {isWin ? "YOU WIN" : "GAME OVER"}
            </h1>

            <div className="pixel-box" style={{ width: '100%', maxWidth: '500px', textAlign: 'center' }}>
                <div style={{ marginBottom: '20px' }}>
                    <p style={{ color: '#aaa', fontSize: '0.8rem' }}>FINAL SCORE</p>
                    <p style={{ fontSize: '3rem', margin: '10px 0' }}>{result.score}</p>
                </div>

                <div style={{
                    display: 'flex',
                    justifyContent: 'space-around',
                    marginBottom: '30px',
                    borderTop: '2px dashed #555',
                    paddingTop: '20px'
                }}>
                    <div>
                        <p style={{ fontSize: '0.7rem', color: '#aaa' }}>CORRECT</p>
                        <p style={{ fontSize: '1.5rem' }}>{result.correctCount}</p>
                    </div>
                    <div>
                        <p style={{ fontSize: '0.7rem', color: '#aaa' }}>STATUS</p>
                        <p style={{ color: isWin ? 'var(--color-success)' : 'var(--color-accent)' }}>
                            {isWin ? "CLEAR" : "FAIL"}
                        </p>
                    </div>
                </div>

                <button
                    className="pixel-btn"
                    style={{ width: '100%' }}
                    onClick={onReset}
                >
                    TRY AGAIN
                </button>
            </div>
        </div>
    );
}
