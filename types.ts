
export interface Question {
    clue: string;
    clueType: 'symbol' | 'atomicNumber' | 'group';
    options: string[];
    correctAnswer: string;
}

export interface PlayerState {
    currentLevel: number;
    totalStars: number;
    levelStars: { [level: number]: number };
}

export enum GameStatus {
    Home = 'HOME',
    Playing = 'PLAYING',
    LevelComplete = 'LEVEL_COMPLETE',
    Leaderboard = 'LEADERBOARD'
}
