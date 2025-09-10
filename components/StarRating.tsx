
import React from 'react';
import StarIcon from './icons/StarIcon';

interface StarRatingProps {
    rating: number;
    size?: string;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, size = 'h-8 w-8' }) => {
    return (
        <div className="flex items-center justify-center space-x-1">
            {[...Array(5)].map((_, index) => {
                const starNumber = index + 1;
                return (
                    <StarIcon
                        key={starNumber}
                        className={`${size} ${starNumber <= rating ? 'text-yellow-400' : 'text-slate-300 opacity-50'}`}
                    />
                );
            })}
        </div>
    );
};

export default StarRating;
