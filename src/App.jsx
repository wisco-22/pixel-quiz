import React from 'react';
import WelcomeView from './views/WelcomeView';
import GameView from './views/GameView';
import ResultView from './views/ResultView';
import { useGameLogic, GAME_STATUS } from './hooks/useGameLogic';

function App() {
  const {
    status,
    userId,
    questions,
    currentIndex,
    answers,
    result,
    startGame,
    selectAnswer,
    nextQuestion,
    resetGame,
    errorMsg,
    isConfirmed,
    confirmAnswer
  } = useGameLogic();

  // Simple loading component
  if (status === GAME_STATUS.LOADING || status === GAME_STATUS.SUBMITTING) {
    return (
      <div className="container">
        <h2 className="blink">LOADING...</h2>
      </div>
    );
  }

  if (status === GAME_STATUS.ERROR) {
    return (
      <div className="container">
        <h2 style={{ color: 'red' }}>ERROR</h2>
        <p>{errorMsg}</p>
        <button className="pixel-btn" onClick={resetGame} style={{ marginTop: '20px' }}>BACK</button>
      </div>
    )
  }

  return (
    <>
      {status === GAME_STATUS.WELCOME && (
        <WelcomeView onStart={startGame} />
      )}

      {status === GAME_STATUS.PLAYING && (
        <GameView
          questions={questions}
          currentIndex={currentIndex}
          onAnswer={selectAnswer}
          selectedAnswer={answers[questions[currentIndex].id]}
          onNext={nextQuestion}
          onConfirm={confirmAnswer}
          isConfirmed={isConfirmed}
        />
      )}

      {status === GAME_STATUS.RESULT && (
        <ResultView result={result} onReset={resetGame} />
      )}
    </>
  );
}

export default App;
