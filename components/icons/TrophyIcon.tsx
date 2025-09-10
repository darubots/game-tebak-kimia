
import React from 'react';

const TrophyIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
    >
        <path
            fillRule="evenodd"
            d="M5.166 2.073A8.25 8.25 0 0112 2.25a8.25 8.25 0 016.834-.177 1.5 1.5 0 011.833 2.275l-1.935 4.98-2.65-2.65A1.5 1.5 0 0015 6.75h-1.5a1.5 1.5 0 00-1.5 1.5v.75a.75.75 0 01-1.5 0v-.75a.75.75 0 01.75-.75h.75a.75.75 0 000-1.5H12a2.25 2.25 0 00-2.25 2.25v.75a.75.75 0 01-1.5 0v-.75A.75.75 0 019 7.5h.75a.75.75 0 000-1.5H9A1.5 1.5 0 007.5 7.5v1.618l-2.65 2.65L3.333 4.348A1.5 1.5 0 015.166 2.073zM12 12.75a.75.75 0 00-1.5 0v2.25H9a.75.75 0 000 1.5h1.5v1.5a.75.75 0 001.5 0v-1.5H15a.75.75 0 000-1.5h-1.5V12.75z"
            clipRule="evenodd"
        />
        <path
            d="M3 13.5a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 13.5zM8.25 21a.75.75 0 01.75-.75h6a.75.75 0 010 1.5H9a.75.75 0 01-.75-.75z"
        />
    </svg>
);

export default TrophyIcon;
