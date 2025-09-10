
import React, { useState, useEffect, useCallback } from 'react';
import { generateLevelQuestions } from '../services/geminiService';
import type { Question } from '../types';
import Timer from './Timer';
import Mascot from './Mascot';
import { QUESTIONS_PER_LEVEL, TIME_PER_QUESTION } from '../constants';

interface GameScreenProps {
    level: number;
    onLevelComplete: (level: number, stars: number) => void;
    onQuit: () => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ level, onLevelComplete, onQuit }) => {
    const [questions, setQuestions] = useState<Question[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    
    useEffect(() => {
        const fetchQuestions = async () => {
            setIsLoading(true);
            const fetchedQuestions = await generateLevelQuestions(level);
            // Shuffle options for each question
            const shuffledQuestions = fetchedQuestions.map(q => ({
                ...q,
                options: [...q.options].sort(() => Math.random() - 0.5)
            }));
            setQuestions(shuffledQuestions);
            setIsLoading(false);
        };
        fetchQuestions();
    }, [level]);
    
    const finishLevel = useCallback(() => {
        const percentage = (score / QUESTIONS_PER_LEVEL) * 100;
        let stars = 0;
        if (percentage >= 100) stars = 5;
        else if (percentage >= 80) stars = 4;
        else if (percentage >= 60) stars = 3;
        else if (percentage >= 40) stars = 2;
        else if (percentage >= 20) stars = 1;
        onLevelComplete(level, stars);
    }, [score, onLevelComplete, level]);

    const handleNextQuestion = useCallback(() => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setSelectedAnswer(null);
            setIsAnswered(false);
        } else {
            finishLevel();
        }
    }, [currentQuestionIndex, questions.length, finishLevel]);

    const handleAnswer = useCallback((answer: string) => {
        if (isAnswered) return;
        
        setIsAnswered(true);
        setSelectedAnswer(answer);

        if (answer === questions[currentQuestionIndex].correctAnswer) {
            setScore(prev => prev + 1);
        }
        
        setTimeout(() => {
            handleNextQuestion();
        }, 1500); // Wait 1.5 seconds before next question
    }, [isAnswered, questions, currentQuestionIndex, handleNextQuestion]);
    
    const handleTimeUp = useCallback(() => {
        if (isAnswered) return;
        setIsAnswered(true);
        setTimeout(() => {
            handleNextQuestion();
        }, 1500);
    }, [isAnswered, handleNextQuestion]);

    if (isLoading) {
        return (
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl text-center flex flex-col items-center">
                 <Mascot className="w-48 h-48" />
                 <h2 className="text-3xl font-black text-indigo-600 mt-4 animate-pulse">Preparing Level {level}...</h2>
                 <p className="text-slate-500 mt-2">Our little atoms are working hard!</p>
            </div>
        );
    }

    if (questions.length === 0) {
        return (
             <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl text-center">
                 <h2 className="text-2xl font-bold text-red-600">Oh no!</h2>
                 <p className="text-slate-600 mt-2">We couldn't load the questions for this level. Please try again later.</p>
                 <button onClick={onQuit} className="mt-6 bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg">Back to Home</button>
             </div>
        );
    }
    
    const currentQuestion = questions[currentQuestionIndex];

    const getButtonClass = (option: string) => {
        if (!isAnswered) {
            return 'bg-white hover:bg-sky-100 text-sky-700';
        }
        if (option === currentQuestion.correctAnswer) {
            return 'bg-green-500 text-white animate-pulse';
        }
        if (option === selectedAnswer && option !== currentQuestion.correctAnswer) {
            return 'bg-red-500 text-white animate-shake';
        }
        return 'bg-slate-300 text-slate-500 opacity-60';
    };

    return (
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-3xl shadow-2xl w-full">
            <div className="flex justify-between items-center mb-4">
                <span className="text-xl font-bold text-indigo-600">Level {level}</span>
                <span className="text-lg font-bold text-slate-600">{currentQuestionIndex + 1} / {questions.length}</span>
            </div>
            <div className="mb-4">
                <Timer key={currentQuestionIndex} duration={TIME_PER_QUESTION} onTimeUp={handleTimeUp} isPaused={isAnswered} />
            </div>
            
            <div className="bg-sky-500 rounded-2xl p-8 my-6 flex flex-col items-center justify-center min-h-[160px]">
                <p className="text-sm text-sky-100 font-semibold mb-1">What element is this?</p>
                <p className="text-7xl font-black text-white" style={{textShadow: '3px 3px 0px rgba(0,0,0,0.2)'}}>{currentQuestion.clue}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {currentQuestion.options.map((option) => (
                    <button 
                        key={option}
                        onClick={() => handleAnswer(option)}
                        disabled={isAnswered}
                        className={`p-4 rounded-xl shadow-md text-lg font-bold transition-all duration-300 transform active:scale-95 ${getButtonClass(option)}`}
                    >
                        {option}
                    </button>
                ))}
            </div>
             <button onClick={onQuit} className="w-full mt-6 bg-slate-400 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded-lg text-sm">
                Quit
            </button>
        </div>
    );
};

export default GameScreen;
