
import React, { useState, useEffect, useMemo } from 'react';

interface TimerProps {
    duration: number;
    onTimeUp: () => void;
    isPaused: boolean;
}

const Timer: React.FC<TimerProps> = ({ duration, onTimeUp, isPaused }) => {
    const [timeLeft, setTimeLeft] = useState(duration);

    useEffect(() => {
        setTimeLeft(duration);
    }, [duration]);

    useEffect(() => {
        if (isPaused || timeLeft <= 0) {
            return;
        }

        const intervalId = setInterval(() => {
            setTimeLeft(prevTime => prevTime - 1);
        }, 1000);

        return () => clearInterval(intervalId);
    }, [timeLeft, isPaused]);

    useEffect(() => {
        if (timeLeft === 0) {
            onTimeUp();
        }
    }, [timeLeft, onTimeUp]);

    const progress = useMemo(() => (timeLeft / duration) * 100, [timeLeft, duration]);

    const progressColor = useMemo(() => {
        if (progress > 50) return 'bg-green-500';
        if (progress > 25) return 'bg-yellow-500';
        return 'bg-red-500';
    }, [progress]);

    return (
        <div className="w-full bg-slate-200 rounded-full h-4 shadow-inner overflow-hidden">
            <div
                className={`h-4 rounded-full ${progressColor} transition-all duration-500 ease-linear`}
                style={{ width: `${progress}%` }}
            ></div>
        </div>
    );
};

export default Timer;
