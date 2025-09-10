
import React from 'react';
import StarRating from './StarRating';
import Mascot from './Mascot';
import { STARS_TO_UNLOCK } from '../constants';
import StarIcon from './icons/StarIcon';

interface LevelCompleteScreenProps {
    level: number;
    starsEarned: number;
    totalStars: number;
    onNextLevel: () => void;
    onReplay: () => void;
    onHome: () => void;
    canUnlockNext: boolean;
    isLastLevel: boolean;
}

const LevelCompleteScreen: React.FC<LevelCompleteScreenProps> = ({
    level,
    starsEarned,
    totalStars,
    onNextLevel,
    onReplay,
    onHome,
    canUnlockNext,
    isLastLevel
}) => {
    
    const message = starsEarned >= 3 ? "Great Job!" : "Nice Try!";

    return (
        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl text-center flex flex-col items-center">
            <Mascot className="w-32 h-32 -mt-20" />
            <h2 className="text-4xl font-black text-indigo-700 mt-2">{message}</h2>
            <p className="text-slate-600 mt-1 mb-6">You completed Level {level}!</p>
            
            <div className="my-4">
                <p className="font-bold text-slate-700 mb-2">You earned:</p>
                <StarRating rating={starsEarned} size="h-12 w-12" />
            </div>

            <div className="flex items-center justify-center bg-yellow-100 border-2 border-yellow-300 rounded-full px-4 py-1 my-6">
                <StarIcon className="w-6 h-6 text-yellow-500 mr-2" />
                <span className="font-bold text-yellow-800 text-xl">{totalStars} Total Stars</span>
            </div>

            <div className="w-full space-y-3">
                {!isLastLevel && (
                     <>
                        <button 
                            onClick={onNextLevel}
                            disabled={!canUnlockNext}
                            className="w-full bg-yellow-400 hover:bg-yellow-500 text-yellow-900 font-extrabold text-xl py-4 px-4 rounded-xl shadow-lg transition-transform transform hover:scale-105 active:scale-95 disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed"
                        >
                            Next Level
                        </button>
                        {!canUnlockNext && <p className="text-sm text-red-600 font-semibold">You need at least {STARS_TO_UNLOCK} stars to unlock the next level.</p>}
                    </>
                )}

                 {isLastLevel && canUnlockNext && (
                    <p className="text-lg font-bold text-green-600 p-4 bg-green-100 rounded-lg">Congratulations! You've completed all the levels!</p>
                )}

                <button onClick={onReplay} className="w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-transform transform hover:scale-105 active:scale-95">
                    Replay Level
                </button>
                <button onClick={onHome} className="w-full bg-slate-500 hover:bg-slate-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-transform transform hover:scale-105 active:scale-95">
                    Back to Home
                </button>
            </div>
        </div>
    );
};

export default LevelCompleteScreen;
