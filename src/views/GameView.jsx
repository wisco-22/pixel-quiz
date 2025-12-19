import React from 'react';
import '../styles/components.css';

export default function GameView({
    questions,
    currentIndex,
    onAnswer,
    selectedAnswer,
    onNext,
    onConfirm,
    isConfirmed
}) {
    const question = questions[currentIndex];
    const total = questions.length;

    // DiceBear URL
    const avatarSeed = question.id || currentIndex;
    const avatarUrl = `https://api.dicebear.com/9.x/pixel-art/svg?seed=${avatarSeed}`;

    const handleOptionClick = (key) => {
        onAnswer(key);
    };

    const getOptionStyle = (key) => {
        let style = {
            textAlign: 'left',
            fontSize: '0.8rem'
        };

        if (isConfirmed) {
            // Logic for confirmed state
            if (key === question.correctAnswer) {
                style.backgroundColor = 'var(--color-success, #4caf50)';
                style.color = '#fff';
            } else if (key === selectedAnswer) {
                style.backgroundColor = 'var(--color-error, #f44336)';
                style.color = '#fff';
            }
        } else {
            // Logic for selecting state
            if (selectedAnswer === key) {
                style.backgroundColor = '#ffeb3b';
                style.color = '#000';
            }
        }
        return style;
    };

    return (
        <div className="container">
            {/* Header / Stats */}
            <div style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '20px',
                borderBottom: '4px solid #fff',
                paddingBottom: '10px'
            }}>
                <span>LEVEL {currentIndex + 1}/{total}</span>
            </div>

            {/* Main Content */}
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                width: '100%',
                gap: '20px'
            }}>
                {/* Avatar (Boss) */}
                <div className="pixel-box" style={{ padding: '5px' }}>
                    <img
                        src={avatarUrl}
                        alt="Boss"
                        style={{ width: '100px', height: '100px', display: 'block' }}
                    />
                </div>

                {/* Question Box */}
                <div className="pixel-box" style={{ width: '100%', minHeight: '120px' }}>
                    <p style={{ lineHeight: '1.6' }}>{question.question}</p>
                </div>

                {/* Options */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '15px',
                    width: '100%'
                }}>
                    {Object.entries(question.options).map(([key, value]) => (
                        <button
                            key={key}
                            className="pixel-btn"
                            disabled={isConfirmed}
                            style={getOptionStyle(key)}
                            onClick={() => handleOptionClick(key)}
                        >
                            {key}. {value}
                        </button>
                    ))}
                </div>

                {selectedAnswer && (
                    <button
                        className="pixel-btn"
                        style={{
                            marginTop: '20px',
                            width: '100%',
                            backgroundColor: isConfirmed ? '#fff' : 'var(--color-success)',
                            color: isConfirmed ? '#000' : '#fff'
                        }}
                        onClick={isConfirmed ? onNext : onConfirm}
                    >
                        {isConfirmed ? 'NEXT >' : 'CONFIRM >'}
                    </button>
                )}
            </div>
        </div>
    );
}
