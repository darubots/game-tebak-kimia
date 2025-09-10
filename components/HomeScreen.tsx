
import React, { useState } from 'react';
import type { PlayerState } from '../types';
import Mascot from './Mascot';
import StarRating from './StarRating';
import LockIcon from './icons/LockIcon';
import TrophyIcon from './icons/TrophyIcon';
import StarIcon from './icons/StarIcon';
import { TOTAL_LEVELS, STARS_TO_UNLOCK } from '../constants';

interface HomeScreenProps {
    playerState: PlayerState;
    onStartGame: (level: number) => void;
    onShowLeaderboard: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ playerState, onStartGame, onShowLeaderboard }) => {
    const [showLevels, setShowLevels] = useState(false);

    const isLevelUnlocked = (level: number) => {
        if (level === 1) return true;
        const prevLevel = level - 1;
        const starsOnPrevLevel = playerState.levelStars[prevLevel] || 0;
        return starsOnPrevLevel >= STARS_TO_UNLOCK;
    };

    const LevelSelector: React.FC = () => (
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl animate-fade-in">
            <h2 className="text-3xl font-black text-center text-indigo-600 mb-6">Select a Level</h2>
            <div className="grid grid-cols-3 gap-4">
                {[...Array(TOTAL_LEVELS)].map((_, i) => {
                    const level = i + 1;
                    const unlocked = isLevelUnlocked(level);
                    const stars = playerState.levelStars[level] || 0;
                    return (
                        <button
                            key={level}
                            onClick={() => unlocked && onStartGame(level)}
                            disabled={!unlocked}
                            className={`relative flex flex-col items-center justify-center p-3 aspect-square rounded-xl transition-transform transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed
                                ${unlocked ? 'bg-sky-400 text-white shadow-lg hover:bg-sky-500' : 'bg-slate-300 text-slate-600'}`}
                        >
                            {!unlocked && (
                                <div className="absolute inset-0 bg-black/30 rounded-xl flex items-center justify-center">
                                    <LockIcon className="h-8 w-8 text-white" />
                                </div>
                            )}
                            <span className="text-4xl font-black">{level}</span>
                            <div className="flex">
                                <StarRating rating={stars} size="h-4 w-4" />
                            </div>
                        </button>
                    );
                })}
            </div>
            <button onClick={() => setShowLevels(false)} className="w-full mt-6 bg-slate-500 hover:bg-slate-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-transform transform hover:scale-105 active:scale-95">
                Back
            </button>
        </div>
    );

    const MainMenu: React.FC = () => (
        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl text-center flex flex-col items-center animate-fade-in-up">
            <Mascot className="w-48 h-48 -mt-24" />
            <h1 className="text-5xl font-black text-indigo-700 mt-2" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>ChemQuest</h1>
            <p className="text-slate-600 mt-2 mb-6">The Periodic Table Adventure!</p>
            
            <div className="flex items-center justify-center bg-yellow-100 border-2 border-yellow-300 rounded-full px-4 py-1 mb-8">
                <StarIcon className="w-6 h-6 text-yellow-500 mr-2" />
                <span className="font-bold text-yellow-800 text-xl">{playerState.totalStars} Total Stars</span>
            </div>

            <div className="w-full space-y-4">
                <button onClick={() => setShowLevels(true)} className="w-full bg-yellow-400 hover:bg-yellow-500 text-yellow-900 font-extrabold text-2xl py-4 px-4 rounded-2xl shadow-lg transition-transform transform hover:scale-105 active:scale-95">
                    Start Adventure
                </button>
                <button onClick={onShowLeaderboard} className="w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-transform transform hover:scale-105 active:scale-95 flex items-center justify-center">
                    <TrophyIcon className="w-5 h-5 mr-2" />
                    Leaderboard
                </button>
            </div>
        </div>
    );
    
    return showLevels ? <LevelSelector /> : <MainMenu />;
};

export default HomeScreen;
