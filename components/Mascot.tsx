
import React from 'react';

const Mascot: React.FC<{ className?: string }> = ({ className }) => {
    return (
        <svg
            viewBox="0 0 200 200"
            className={className}
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <radialGradient id="grad-nucleus" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0%" stopColor="#80d0ff" />
                    <stop offset="100%" stopColor="#40a0ff" />
                </radialGradient>
                <radialGradient id="grad-electron" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0%" stopColor="#fde047" />
                    <stop offset="100%" stopColor="#facc15" />
                </radialGradient>
            </defs>
            <g transform="translate(100, 100)">
                {/* Electron Paths */}
                <ellipse
                    cx="0"
                    cy="0"
                    rx="80"
                    ry="30"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="3"
                    strokeOpacity="0.7"
                    transform="rotate(45)"
                />
                <ellipse
                    cx="0"
                    cy="0"
                    rx="80"
                    ry="30"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="3"
                    strokeOpacity="0.7"
                    transform="rotate(-45)"
                />
                <ellipse
                    cx="0"
                    cy="0"
                    rx="60"
                    ry="60"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="3"
                    strokeOpacity="0.7"
                />

                {/* Electrons */}
                <circle cx="0" cy="-60" r="10" fill="url(#grad-electron)" />
                <circle cx="71" cy="-35" r="10" fill="url(#grad-electron)" transform="rotate(45, 71, -35)" />
                <circle cx="-56" cy="56" r="10" fill="url(#grad-electron)" transform="rotate(-45, -56, 56)"/>
                
                {/* Nucleus */}
                <circle cx="0" cy="0" r="40" fill="url(#grad-nucleus)" stroke="#3b82f6" strokeWidth="3" />

                {/* Face */}
                <circle cx="-12" cy="-5" r="4" fill="white" />
                <circle cx="12" cy="-5" r="4" fill="white" />
                <circle cx="-12" cy="-5" r="2" fill="black" />
                <circle cx="12" cy="-5" r="2" fill="black" />
                <path
                    d="M -15 10 Q 0 25 15 10"
                    stroke="white"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                />
            </g>
        </svg>
    );
};

export default Mascot;
