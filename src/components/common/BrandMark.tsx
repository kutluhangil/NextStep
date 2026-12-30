import React from 'react';

interface BrandMarkProps {
    size?: number;
    showWordmark?: boolean;
    inverted?: boolean;
    className?: string;
}

/**
 * LottieFiles-inspired crisp teal badge + geometric step arrow mark for NextStep.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
    size = 32,
    showWordmark = true,
    inverted = false,
    className = '',
}) => (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
        <svg
            width={size}
            height={size}
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
        >
            <rect width="36" height="36" rx="10" fill={inverted ? '#00C9A7' : '#009F93'} />
            {/* Stylized fluid ascending step curve */}
            <path
                d="M10.5 25C14.8 25 16.4 20.5 18 17.5C19.6 14.5 21.4 11 25.5 11"
                stroke="#ffffff"
                strokeWidth="3.2"
                strokeLinecap="round"
            />
            <circle cx="25.5" cy="11" r="2.6" fill="#FFD23F" />
            <circle cx="10.5" cy="25" r="2.3" fill="#ffffff" />
        </svg>
        {showWordmark && (
            <span
                className={`font-display text-[20px] font-bold tracking-[-0.03em] leading-none ${
                    inverted ? 'text-white' : 'text-[#09090b] dark:text-white'
                }`}
                style={{ color: inverted ? '#ffffff' : undefined }}
            >
                NextStep
            </span>
        )}
    </span>
);
