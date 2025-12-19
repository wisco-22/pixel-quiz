import axios from 'axios';

const API_URL = import.meta.env.VITE_GOOGLE_APP_SCRIPT_URL;

// Mock data for development when API_URL is not set
const MOCK_QUESTIONS = [
    {
        id: 'q1',
        question: 'React 是由哪家公司开发的？',
        options: { A: 'Google', B: 'Facebook', C: 'Amazon', D: 'Microsoft' },
        correctAnswer: 'B'
    },
    {
        id: 'q2',
        question: '以下哪个不是 React Hook？',
        options: { A: 'useState', B: 'useEffect', C: 'useClass', D: 'useMemo' },
        correctAnswer: 'C'
    },
    {
        id: 'q3',
        question: 'Vite 的发音接近哪个单词？',
        options: { A: 'Vote', B: 'Veet', C: 'Byte', D: 'White' },
        correctAnswer: 'B'
    },
    {
        id: 'q4',
        question: 'Pixel Art 中常见的文件格式是？',
        options: { A: 'SVG', B: 'PNG', C: 'JPG', D: 'TIFF' },
        correctAnswer: 'B'
    },
    {
        id: 'q5',
        question: 'HTML5 中用于绘图的标签是？',
        options: { A: 'paint', B: 'draw', C: 'canvas', D: 'graphic' },
        correctAnswer: 'C'
    }
];

export const fetchQuestions = async () => {
    if (!API_URL) {
        console.warn("API URL not set, using mock data");
        // Simulate delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        return MOCK_QUESTIONS;
    }

    try {
        // Use fetch instead of axios to avoid potential CORS/Preflight issues with GAS
        const response = await fetch(API_URL);
        const data = await response.json();

        if (data.status === 'success') {
            return data.data;
        } else {
            throw new Error(data.message || 'Failed to fetch questions');
        }
    } catch (error) {
        console.error("Fetch questions error:", error);
        throw error;
    }
};

export const submitAnswers = async (id, answers) => {
    if (!API_URL) {
        console.warn("API URL not set, simulating submission");
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Calculate mock score
        // Assume A is always correct for mock
        let score = 0;
        Object.values(answers).forEach(val => {
            if (val === 'A' || val === 'B') score += 10; // Randomly allow some
        });

        return {
            status: 'success',
            score: 30,
            passed: true,
            correctCount: 3
        };
    }

    // Use distinct parameter name for text/plain JSON POST to GAS to avoid CORS preflight issues sometimes, 
    // but GAS `doPost` usually handles text/plain well with `Content-Type: text/plain;charset=utf-8`
    // standard axios post sends application/json which triggers OPTIONS. GAS doesn't support OPTIONS well.
    // Workaround: Send as text/plain (no preflight).

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            body: JSON.stringify({ id, answers }),
            headers: {
                "Content-Type": "text/plain;charset=utf-8",
            },
        });
        const result = await response.json();
        return result;
    } catch (error) {
        console.error("Submit answers error:", error);
        throw error;
    }
};
