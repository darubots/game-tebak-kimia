
import React, { useState, useEffect, useCallback } from 'react';
import type { PlayerState } from './types';
import { GameStatus } from './types';
import HomeScreen from './components/HomeScreen';
import GameScreen from './components/GameScreen';
import LevelCompleteScreen from './components/LevelCompleteScreen';
import LeaderboardScreen from './components/LeaderboardScreen';
import { TOTAL_LEVELS, STARS_TO_UNLOCK } from './constants';

const App: React.FC = () => {
    const [playerState, setPlayerState] = useState<PlayerState>(() => {
        try {
            const savedState = localStorage.getItem('chemQuestPlayerState');
            if (savedState) {
                return JSON.parse(savedState);
            }
        } catch (error) {
            console.error("Failed to parse player state from localStorage", error);
        }
        return {
            currentLevel: 1,
            totalStars: 0,
            levelStars: {},
        };
    });
    
    const [gameStatus, setGameStatus] = useState<GameStatus>(GameStatus.Home);
    const [lastStarsEarned, setLastStarsEarned] = useState(0);

    useEffect(() => {
        try {
            localStorage.setItem('chemQuestPlayerState', JSON.stringify(playerState));
        } catch (error) {
            console.error("Failed to save player state to localStorage", error);
        }
    }, [playerState]);

    const handleStartGame = useCallback((level: number) => {
        setPlayerState(prev => ({ ...prev, currentLevel: level }));
        setGameStatus(GameStatus.Playing);
    }, []);

    const handleLevelComplete = useCallback((level: number, stars: number) => {
        setLastStarsEarned(stars);
        setPlayerState(prev => {
            const existingStars = prev.levelStars[level] || 0;
            const newStars = Math.max(existingStars, stars);
            const starDifference = newStars - existingStars;
            
            return {
                ...prev,
                totalStars: prev.totalStars + starDifference,
                levelStars: {
                    ...prev.levelStars,
                    [level]: newStars
                }
            };
        });
        setGameStatus(GameStatus.LevelComplete);
    }, []);

    const handleNextLevel = useCallback(() => {
        const nextLevel = playerState.currentLevel + 1;
        if (nextLevel <= TOTAL_LEVELS) {
            handleStartGame(nextLevel);
        }
    }, [playerState.currentLevel, handleStartGame]);
    
    const handleReplay = useCallback(() => {
        handleStartGame(playerState.currentLevel);
    }, [playerState.currentLevel, handleStartGame]);

    const navigateToHome = useCallback(() => setGameStatus(GameStatus.Home), []);
    const navigateToLeaderboard = useCallback(() => setGameStatus(GameStatus.Leaderboard), []);

    const renderScreen = () => {
        switch (gameStatus) {
            case GameStatus.Playing:
                return (
                    <GameScreen
                        level={playerState.currentLevel}
                        onLevelComplete={handleLevelComplete}
                        onQuit={navigateToHome}
                    />
                );
            case GameStatus.LevelComplete:
                const currentLevelStars = playerState.levelStars[playerState.currentLevel] || 0;
                const canUnlockNext = currentLevelStars >= STARS_TO_UNLOCK;
                const isLastLevel = playerState.currentLevel === TOTAL_LEVELS;
                return (
                    <LevelCompleteScreen
                        level={playerState.currentLevel}
                        starsEarned={lastStarsEarned}
                        totalStars={playerState.totalStars}
                        onNextLevel={handleNextLevel}
                        onReplay={handleReplay}
                        onHome={navigateToHome}
                        canUnlockNext={canUnlockNext}
                        isLastLevel={isLastLevel}
                    />
                );
            case GameStatus.Leaderboard:
                return (
                    <LeaderboardScreen
                        playerStars={playerState.totalStars}
                        onHome={navigateToHome}
                    />
                );
            case GameStatus.Home:
            default:
                return (
                    <HomeScreen
                        playerState={playerState}
                        onStartGame={handleStartGame}
                        onShowLeaderboard={navigateToLeaderboard}
                    />
                );
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center p-4 chemquest-bg">
            <div className="w-full max-w-md mx-auto">
                {renderScreen()}
            </div>
        </div>
    );
};

export default App;
