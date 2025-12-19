import { useState, useEffect } from 'react';
import { fetchQuestions, submitAnswers } from '../services/api';

export const GAME_STATUS = {
    WELCOME: 'WELCOME',
    LOADING: 'LOADING',
    PLAYING: 'PLAYING',
    SUBMITTING: 'SUBMITTING',
    RESULT: 'RESULT',
    ERROR: 'ERROR'
};

export const useGameLogic = () => {
    const [status, setStatus] = useState(GAME_STATUS.WELCOME);
    const [userId, setUserId] = useState('');
    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState({}); // { qId: optionKey }
    const [result, setResult] = useState(null);
    const [errorMsg, setErrorMsg] = useState('');

    const [isConfirmed, setIsConfirmed] = useState(false);

    const startGame = async (id) => {
        if (!id.trim()) {
            alert("PLEASE ENTER ID");
            return;
        }
        setUserId(id);
        setStatus(GAME_STATUS.LOADING);
        try {
            const q = await fetchQuestions();
            setQuestions(q);
            setAnswers({});
            setCurrentIndex(0);
            setIsConfirmed(false);
            setResult(null);
            setStatus(GAME_STATUS.PLAYING);
        } catch (e) {
            console.error(e);
            setErrorMsg(`FAILED TO LOAD DATA: ${e.message || e}`);
            setStatus(GAME_STATUS.ERROR);
        }
    };

    const selectAnswer = (optionKey) => {
        if (isConfirmed) return; // Prevent changing after confirmation
        const currentQ = questions[currentIndex];
        setAnswers(prev => ({
            ...prev,
            [currentQ.id]: optionKey
        }));
    };

    const confirmAnswer = () => {
        setIsConfirmed(true);
    };

    const nextQuestion = async () => {
        setIsConfirmed(false);
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            // Finish
            await finishGame();
        }
    };

    const finishGame = async () => {
        setStatus(GAME_STATUS.SUBMITTING);
        try {
            // Calculate score locally or wait for server?
            // Requirement says: "Compute calculated score... record to Google Sheets"
            // We send answers to server.
            const res = await submitAnswers(userId, answers);
            setResult(res);
            setStatus(GAME_STATUS.RESULT);
        } catch (e) {
            console.error(e);
            setErrorMsg("FAILED TO SUBMIT");
            setStatus(GAME_STATUS.ERROR);
        }
    };

    const resetGame = () => {
        setStatus(GAME_STATUS.WELCOME);
        setUserId('');
        setResult(null);
        setAnswers({});
        setCurrentIndex(0);
    }

    return {
        status,
        userId,
        questions,
        currentIndex,
        currentQuestion: questions[currentIndex],
        answers,
        result,
        errorMsg,
        isConfirmed,
        startGame,
        selectAnswer,
        confirmAnswer,
        nextQuestion,
        resetGame
    };
};
