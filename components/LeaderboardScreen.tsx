
import React from 'react';
import TrophyIcon from './icons/TrophyIcon';
import StarIcon from './icons/StarIcon';

interface LeaderboardScreenProps {
    playerStars: number;
    onHome: () => void;
}

const mockLeaderboard = [
    { name: 'Cosmic-C', stars: 18 },
    { name: 'Galaxy-G', stars: 15 },
    { name: 'Atom-A', stars: 12 },
    { name: 'Molecule-M', stars: 8 },
    { name: 'Quark-Q', stars: 5 },
];

const LeaderboardScreen: React.FC<LeaderboardScreenProps> = ({ playerStars, onHome }) => {
    
    const leaderboardData = [...mockLeaderboard, { name: 'You', stars: playerStars }]
        .sort((a, b) => b.stars - a.stars);

    return (
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-3xl shadow-2xl w-full">
            <div className="flex items-center justify-center mb-6">
                <TrophyIcon className="w-10 h-10 text-yellow-500" />
                <h2 className="text-4xl font-black text-indigo-700 ml-3">Leaderboard</h2>
            </div>

            <div className="space-y-3">
                {leaderboardData.map((entry, index) => {
                    const isPlayer = entry.name === 'You';
                    const rankColor = 
                        index === 0 ? 'bg-amber-400' : 
                        index === 1 ? 'bg-slate-300' :
                        index === 2 ? 'bg-amber-600' : 'bg-slate-200';
                    
                    return (
                        <div key={index} className={`flex items-center p-3 rounded-xl shadow-sm ${isPlayer ? 'bg-sky-200 border-2 border-sky-500' : 'bg-white'}`}>
                            <div className={`flex items-center justify-center w-10 h-10 rounded-full text-white font-bold text-lg mr-4 ${rankColor}`}>
                                {index + 1}
                            </div>
                            <span className={`font-bold text-lg ${isPlayer ? 'text-sky-800' : 'text-slate-700'}`}>{entry.name}</span>
                            <div className="ml-auto flex items-center">
                                <span className="font-black text-xl text-yellow-700 mr-1">{entry.stars}</span>
                                <StarIcon className="w-6 h-6 text-yellow-500" />
                            </div>
                        </div>
                    );
                })}
            </div>

            <button onClick={onHome} className="w-full mt-8 bg-slate-500 hover:bg-slate-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-transform transform hover:scale-105 active:scale-95">
                Back to Home
            </button>
        </div>
    );
};

export default LeaderboardScreen;
