import type { CSSProperties } from 'react';

const CONFETTI = ['#ffbf00', '#ff8eed', '#00ddb3', '#3a86ff', '#ff7a2f', '#9b6bff'];

export function Confetti({ count = 14, fall = 460 }: { count?: number; fall?: number }) {
    return (
        <>
            {Array.from({ length: count }, (_, i) => (
                <span
                    key={i}
                    className="ns-fall absolute"
                    style={{
                        left: `${(i * 37 + 6) % 96}%`,
                        top: 0,
                        width: i % 3 ? 10 : 8,
                        height: i % 3 ? 16 : 8,
                        borderRadius: i % 3 ? 2 : 99,
                        background: CONFETTI[i % CONFETTI.length],
                        animationDelay: `${-(i * 0.71) % 4.2}s`,
                        '--fall': `${fall}px`,
                    } as CSSProperties}
                />
            ))}
        </>
    );
}

/** Four-pointed sparkle used across the scenes. */
export function Spark({ x, y, size = 20, color = '#ffbf00', delay = 0 }: { x: number; y: number; size?: number; color?: string; delay?: number }) {
    return (
        <svg className="ns-twinkle absolute" style={{ left: x, top: y, animationDelay: `${delay}s` }} width={size} height={size} viewBox="0 0 20 20">
            <path d="M10 0c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10Z" fill={color} />
        </svg>
    );
}

export function Cursor({ color = '#00ddb3', style }: { color?: string; style?: CSSProperties }) {
    return (
        <svg className="absolute" style={{ transition: 'all .9s cubic-bezier(.22,1,.36,1)', ...style }} width="34" height="34" viewBox="0 0 34 34">
            <path d="M4 4l25 9-11 4-5 12L4 4Z" fill={color} stroke="#0b3534" strokeWidth="2" strokeLinejoin="round" />
        </svg>
    );
}

export function Bar({ w, color = '#e4e4e7', h = 8, className = '' }: { w: number | string; color?: string; h?: number; className?: string }) {
    return <span className={`block ${className}`} style={{ width: w, height: h, borderRadius: 99, background: color }} />;
}

export function Chip({ color, children }: { color: string; children: string }) {
    return (
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium" style={{ background: `${color}22`, color: 'inherit' }}>
            <span className="h-2 w-2 rounded-full" style={{ background: color }} />
            {children}
        </span>
    );
}

/** Score ring; value is 0-100. */
export function Ring({ value, size, color = '#00ddb3', track = '#ffffff22', text = '#fff' }: { value: number; size: number; color?: string; track?: string; text?: string }) {
    return (
        <svg width={size} height={size} viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" fill="none" stroke={track} strokeWidth="10" />
            <circle
                cx="50" cy="50" r="42" fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" pathLength="100"
                strokeDasharray={`${value} 100`} transform="rotate(-90 50 50)" style={{ transition: 'stroke-dasharray .9s cubic-bezier(.22,1,.36,1)' }}
            />
            <text x="50" y="60" textAnchor="middle" fontSize="30" fontWeight="600" fill={text}>{value}</text>
        </svg>
    );
}
