import React, { useId, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export type MascotId = 'bot' | 'beats' | 'star' | 'mint' | 'duo' | 'tri';

export type MascotMood =
    | 'idle'
    | 'walk'
    | 'wave'
    | 'celebrate'
    | 'coverEyes'
    | 'peek'
    | 'scan'
    | 'confused';

export interface MascotProps {
    mood?: MascotMood;
    direction?: 'left' | 'right';
    lookAt?: { x: number; y: number }; // normalized -1..1
    size?: number;
    paused?: boolean;
    className?: string;
    onClick?: () => void;
    label?: string;
}

const LIMB = 'var(--ns-limb)';
const SHOE_TEAL = '#00E2B5';
const SHOE_TEAL_DARK = '#00B894';

function useBlink(paused?: boolean, offsetMs = 0) {
    const [blinking, setBlinking] = useState(false);
    useEffect(() => {
        if (paused) return;
        let timeoutId: number;
        let innerId: number;
        const schedule = (initial?: boolean) => {
            const delay = initial ? 1400 + offsetMs : 2600 + Math.random() * 2800;
            timeoutId = window.setTimeout(() => {
                setBlinking(true);
                innerId = window.setTimeout(() => {
                    setBlinking(false);
                    schedule(false);
                }, 145);
            }, delay);
        };
        schedule(true);
        return () => {
            window.clearTimeout(timeoutId);
            window.clearTimeout(innerId);
        };
    }, [paused, offsetMs]);
    return blinking;
}

function clamp(v: number, min: number, max: number) {
    return Math.max(min, Math.min(max, v));
}

function usePupilOffset(lookAt?: { x: number; y: number }, max = 2.6) {
    const px = clamp((lookAt?.x ?? 0) * max, -max, max);
    const py = clamp((lookAt?.y ?? 0) * max, -max, max);
    return { px, py };
}

function getBodyAnimation(mood: MascotMood, paused?: boolean) {
    if (paused) return { y: 0, rotate: 0, scaleY: 1, scaleX: 1 };
    switch (mood) {
        case 'walk':
            return {
                y: [0, -5, 0, -5, 0],
                rotate: [-2.2, 2.2, -2.2],
                scaleY: [1, 0.96, 1.03, 0.96, 1],
            };
        case 'celebrate':
            return {
                y: [0, -14, 0, -10, 0],
                rotate: [-6, 6, -4, 4, 0],
                scaleY: [1, 1.06, 0.94, 1.04, 1],
            };
        case 'wave':
            return {
                y: [0, -4, 0],
                rotate: [-2, 3, -2],
            };
        case 'confused':
            return {
                rotate: [-8, 8, -6, 6, 0],
                y: [0, -2, 0],
            };
        case 'scan':
            return {
                y: [0, -3, 0],
                rotate: [-1, 1, -1],
            };
        case 'coverEyes':
        case 'peek':
            return {
                y: [0, -2, 0],
                rotate: mood === 'peek' ? [0, 3, 0] : 0,
            };
        default:
            return {
                y: [0, -3.5, 0],
                rotate: [-0.8, 0.8, -0.8],
            };
    }
}

function getBodyTransition(mood: MascotMood) {
    if (mood === 'walk') return { duration: 0.62, repeat: Infinity, ease: 'easeInOut' as const };
    if (mood === 'celebrate') return { duration: 0.95, repeat: Infinity, ease: 'easeInOut' as const };
    if (mood === 'wave') return { duration: 1.5, repeat: Infinity, ease: 'easeInOut' as const };
    if (mood === 'confused') return { duration: 1.8, repeat: Infinity, ease: 'easeInOut' as const };
    return { duration: 2.8, repeat: Infinity, ease: 'easeInOut' as const };
}

function getLegAnim(side: 'left' | 'right', mood: MascotMood, paused?: boolean) {
    if (paused) return { rotate: 0, y: 0 };
    if (mood === 'walk') {
        return side === 'left'
            ? { rotate: [-22, 22, -22], y: [0, -2.5, 0] }
            : { rotate: [22, -22, 22], y: [-2.5, 0, -2.5] };
    }
    if (mood === 'celebrate') {
        return side === 'left'
            ? { rotate: [-14, 10, -14], y: [0, -3, 0] }
            : { rotate: [14, -10, 14], y: [0, -3, 0] };
    }
    return { rotate: 0, y: 0 };
}

const legTransition = { duration: 0.62, repeat: Infinity, ease: 'easeInOut' as const };

/* ─────────────────────────────────────────────────────────────────
   1. BOT — Parlak Mavi Robot (ATS & CV Uzmanı)
───────────────────────────────────────────────────────────────── */
export const BotMascot: React.FC<MascotProps> = ({
    mood = 'idle',
    direction = 'right',
    lookAt,
    size = 110,
    paused = false,
    className = '',
    onClick,
    label = 'Bot',
}) => {
    // Gradient ids must differ per instance: a hidden copy would otherwise own them.
    const uid = useId();
    const blinking = useBlink(paused, 200);
    const { px, py } = usePupilOffset(lookAt, 2.2);
    const flip = direction === 'left' ? -1 : 1;

    return (
        <motion.svg
            width={size}
            height={size * 1.1}
            viewBox="0 0 120 132"
            fill="none"
            className={`select-none overflow-visible ${onClick ? 'cursor-pointer' : ''} ${className}`}
            onClick={onClick}
            role={onClick ? 'button' : 'img'}
            aria-label={label}
            whileHover={onClick && !paused ? { scale: 1.07 } : undefined}
            whileTap={onClick ? { scale: 0.94 } : undefined}
        >
            <defs>
                <linearGradient id={`${uid}botBodyGrad`} x1="22" y1="22" x2="96" y2="96" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#46A0FF" />
                    <stop offset="55%" stopColor="#2270F5" />
                    <stop offset="100%" stopColor="#1247C6" />
                </linearGradient>
                <linearGradient id={`${uid}botTopGrad`} x1="28" y1="22" x2="92" y2="42" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#77BCFF" />
                    <stop offset="100%" stopColor="#2D7FF9" />
                </linearGradient>
            </defs>

            {/* Ground shadow */}
            <motion.ellipse
                cx="60"
                cy="124"
                rx="28"
                ry="5"
                fill="#09090b"
                opacity="0.12"
                style={{ transformOrigin: '60px 124px' }}
                animate={paused ? undefined : mood === 'walk' ? { scaleX: [1, 0.78, 1] } : { scaleX: [1, 0.9, 1] }}
                transition={{ duration: mood === 'walk' ? 0.62 : 2.8, repeat: Infinity }}
            />

            <g transform={`translate(60 0) scale(${flip} 1) translate(-60 0)`}>
                {/* Left Leg */}
                <motion.g
                    style={{ transformOrigin: '46px 96px' }}
                    animate={getLegAnim('left', mood, paused)}
                    transition={legTransition}
                >
                    <path d="M46 95V116" stroke={LIMB} strokeWidth="6" strokeLinecap="round" />
                    <path d="M35 117C35 114 39 113 46 113H49V121H36C35.2 121 35 119 35 117Z" fill={SHOE_TEAL} />
                    <path d="M35 119H49V121.5H36C35.3 121.5 35 120.5 35 119Z" fill={SHOE_TEAL_DARK} />
                </motion.g>

                {/* Right Leg */}
                <motion.g
                    style={{ transformOrigin: '74px 96px' }}
                    animate={getLegAnim('right', mood, paused)}
                    transition={legTransition}
                >
                    <path d="M74 95V116" stroke={LIMB} strokeWidth="6" strokeLinecap="round" />
                    <path d="M71 113H77C83 113 86 115 86 118C86 120 85 121 83 121H71V113Z" fill={SHOE_TEAL} />
                    <path d="M71 119H85.5V121.5H71V119Z" fill={SHOE_TEAL_DARK} />
                </motion.g>

                {/* Animated Body + Arms */}
                <motion.g
                    style={{ transformOrigin: '60px 64px' }}
                    animate={getBodyAnimation(mood, paused)}
                    transition={getBodyTransition(mood)}
                >
                    {/* Left Arm */}
                    <motion.path
                        d={
                            mood === 'coverEyes'
                                ? 'M26 62C18 52 28 42 44 48'
                                : mood === 'wave' || mood === 'celebrate'
                                  ? 'M26 62C12 52 10 34 18 24'
                                  : 'M26 62C13 64 13 80 24 85'
                        }
                        stroke={LIMB}
                        strokeWidth="6"
                        strokeLinecap="round"
                        fill="none"
                        animate={
                            paused
                                ? undefined
                                : mood === 'walk'
                                  ? { rotate: [16, -16, 16] }
                                  : mood === 'wave' || mood === 'celebrate'
                                    ? { rotate: [-14, 18, -14] }
                                    : { rotate: [-3, 3, -3] }
                        }
                        style={{ transformOrigin: '26px 62px' }}
                        transition={{ duration: mood === 'walk' ? 0.62 : 1.4, repeat: Infinity }}
                    />

                    {/* Right Arm */}
                    <motion.path
                        d={
                            mood === 'coverEyes' || mood === 'peek'
                                ? 'M94 62C102 52 92 42 76 48'
                                : mood === 'celebrate'
                                  ? 'M94 62C108 50 110 34 102 24'
                                  : 'M94 62C107 64 107 80 96 85'
                        }
                        stroke={LIMB}
                        strokeWidth="6"
                        strokeLinecap="round"
                        fill="none"
                        animate={
                            paused
                                ? undefined
                                : mood === 'walk'
                                  ? { rotate: [-16, 16, -16] }
                                  : mood === 'celebrate'
                                    ? { rotate: [14, -18, 14] }
                                    : { rotate: [3, -3, 3] }
                        }
                        style={{ transformOrigin: '94px 62px' }}
                        transition={{ duration: mood === 'walk' ? 0.62 : 1.4, repeat: Infinity }}
                    />

                    {/* Main Chassis */}
                    <rect x="24" y="24" width="72" height="72" rx="18" fill={`url(#${uid}botBodyGrad)`} />
                    {/* Top Lid Highlight */}
                    <path d="M24 41C24 31.6 31.6 24 41 24H79C88.4 24 96 31.6 96 41V42H24V41Z" fill={`url(#${uid}botTopGrad)`} opacity="0.65" />
                    <path d="M28 41.5H92" stroke="#99CEFF" strokeWidth="1.4" opacity="0.55" />

                    {/* Dark Visor Screen */}
                    <rect x="33" y="42" width="54" height="27" rx="8" fill="#071923" />

                    {/* Glowing Cyan Eyes */}
                    {mood === 'coverEyes' ? (
                        <>
                            <path d="M44 55.5H54" stroke="#00F0C5" strokeWidth="3" strokeLinecap="round" />
                            <path d="M66 55.5H76" stroke="#00F0C5" strokeWidth="3" strokeLinecap="round" />
                        </>
                    ) : (
                        <>
                            {/* Left Eye */}
                            <motion.g animate={{ scaleY: blinking ? 0.15 : 1 }} style={{ transformOrigin: '49px 55.5px' }}>
                                <circle cx={49 + px} cy={55.5 + py} r="6.8" stroke="#00F0C5" strokeWidth="3.2" fill="#071923" />
                                <circle cx={50.5 + px} cy={53.8 + py} r="1.5" fill="#A6FFF0" />
                            </motion.g>
                            {/* Right Eye */}
                            <motion.g
                                animate={{ scaleY: blinking && mood !== 'peek' ? 0.15 : 1 }}
                                style={{ transformOrigin: '71px 55.5px' }}
                            >
                                {mood === 'peek' ? (
                                    <path d="M65 55.5H77" stroke="#00F0C5" strokeWidth="3" strokeLinecap="round" />
                                ) : (
                                    <>
                                        <circle cx={71 + px} cy={55.5 + py} r="6.8" stroke="#00F0C5" strokeWidth="3.2" fill="#071923" />
                                        <circle cx={72.5 + px} cy={53.8 + py} r="1.5" fill="#A6FFF0" />
                                    </>
                                )}
                            </motion.g>
                        </>
                    )}

                    {/* Scan laser line in scan mode */}
                    {mood === 'scan' && !paused && (
                        <motion.rect
                            x="35"
                            y="44"
                            width="50"
                            height="3"
                            rx="1.5"
                            fill="#00F5C8"
                            animate={{ y: [0, 20, 0], opacity: [0.95, 0.35, 0.95] }}
                            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                        />
                    )}

                    {/* Lower Control Panel */}
                    <rect x="35" y="76" width="29" height="12" rx="4" fill="#0A233A" />
                    <motion.rect
                        x="39"
                        y="79.5"
                        width="18"
                        height="2.2"
                        rx="1.1"
                        fill="#00F0C5"
                        animate={paused ? undefined : { opacity: [0.55, 1, 0.55] }}
                        transition={{ duration: 1.6, repeat: Infinity }}
                    />
                    <rect x="39" y="83.5" width="13" height="2" rx="1" fill="#4DD2FF" opacity="0.85" />
                    {/* Status LEDs */}
                    <motion.circle
                        cx="72"
                        cy="82"
                        r="3.4"
                        fill="#FF7A2F"
                        animate={paused ? undefined : { opacity: [0.7, 1, 0.7] }}
                        transition={{ duration: 1.2, repeat: Infinity }}
                    />
                    <motion.circle
                        cx="82"
                        cy="82"
                        r="3.4"
                        fill="#00F0C5"
                        animate={paused ? undefined : { opacity: [1, 0.55, 1] }}
                        transition={{ duration: 1.2, repeat: Infinity }}
                    />
                </motion.g>
            </g>
        </motion.svg>
    );
};

/* ─────────────────────────────────────────────────────────────────
   2. BEATS — Pembe Kulaklıklı Yamuk (Mülakat & Hazırlık Koçu)
───────────────────────────────────────────────────────────────── */
export const BeatsMascot: React.FC<MascotProps> = ({
    mood = 'idle',
    direction = 'right',
    lookAt,
    size = 115,
    paused = false,
    className = '',
    onClick,
    label = 'Beats',
}) => {
    // Gradient ids must differ per instance: a hidden copy would otherwise own them.
    const uid = useId();
    const blinking = useBlink(paused, 600);
    const { px, py } = usePupilOffset(lookAt, 2.4);
    const flip = direction === 'left' ? -1 : 1;

    return (
        <motion.svg
            width={size}
            height={size * 1.2}
            viewBox="0 0 124 148"
            fill="none"
            className={`select-none overflow-visible ${onClick ? 'cursor-pointer' : ''} ${className}`}
            onClick={onClick}
            role={onClick ? 'button' : 'img'}
            aria-label={label}
            whileHover={onClick && !paused ? { scale: 1.07 } : undefined}
            whileTap={onClick ? { scale: 0.94 } : undefined}
        >
            <defs>
                <linearGradient id={`${uid}beatsBodyGrad`} x1="28" y1="42" x2="96" y2="108" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FF97EA" />
                    <stop offset="55%" stopColor="#FF5FD2" />
                    <stop offset="100%" stopColor="#DF3DB8" />
                </linearGradient>
                <linearGradient id={`${uid}beatsBandGrad`} x1="36" y1="36" x2="88" y2="50" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FF7A2F" />
                    <stop offset="50%" stopColor="#FFB800" />
                    <stop offset="100%" stopColor="#FF7A2F" />
                </linearGradient>
            </defs>

            <motion.ellipse
                cx="62"
                cy="140"
                rx="30"
                ry="5"
                fill="#09090b"
                opacity="0.12"
                style={{ transformOrigin: '62px 140px' }}
                animate={paused ? undefined : mood === 'walk' ? { scaleX: [1, 0.76, 1] } : { scaleX: [1, 0.9, 1] }}
                transition={{ duration: mood === 'walk' ? 0.62 : 2.8, repeat: Infinity }}
            />

            <g transform={`translate(62 0) scale(${flip} 1) translate(-62 0)`}>
                {/* Left Leg */}
                <motion.g
                    style={{ transformOrigin: '47px 104px' }}
                    animate={getLegAnim('left', mood, paused)}
                    transition={legTransition}
                >
                    <path d="M47 103V131" stroke={LIMB} strokeWidth="6" strokeLinecap="round" />
                    <rect x="33" y="128" width="18" height="10" rx="5" fill="#FFD23F" />
                    <path d="M35 128H49V133H35V128Z" fill={SHOE_TEAL} />
                </motion.g>

                {/* Right Leg */}
                <motion.g
                    style={{ transformOrigin: '77px 104px' }}
                    animate={getLegAnim('right', mood, paused)}
                    transition={legTransition}
                >
                    <path d="M77 103V131" stroke={LIMB} strokeWidth="6" strokeLinecap="round" />
                    <rect x="73" y="128" width="18" height="10" rx="5" fill={SHOE_TEAL} />
                    <rect x="74" y="125" width="10" height="5" rx="2" fill="#FFD23F" />
                </motion.g>

                {/* Body */}
                <motion.g
                    style={{ transformOrigin: '62px 74px' }}
                    animate={getBodyAnimation(mood, paused)}
                    transition={getBodyTransition(mood)}
                >
                    {/* Curly dark-teal hair puffs */}
                    <circle cx="42" cy="31" r="13" fill="#0B3B3A" />
                    <circle cx="58" cy="24" r="14" fill="#0F4A48" />
                    <circle cx="76" cy="27" r="13" fill="#0B3B3A" />
                    <circle cx="88" cy="37" r="11" fill="#0F4A48" />
                    <circle cx="34" cy="40" r="10" fill="#0F4A48" />

                    {/* Headphone arc */}
                    <path d="M27 62C27 36 42 29 62 29C82 29 97 36 97 62" stroke="#33E8C4" strokeWidth="7" strokeLinecap="round" fill="none" />

                    {/* Pink trapezoid body */}
                    <path
                        d="M36 44C37 38 43 35 62 35C81 35 87 38 88 44L99 95C100 101 95 106 88 106H36C29 106 24 101 25 95L36 44Z"
                        fill={`url(#${uid}beatsBodyGrad)`}
                    />

                    {/* Striped Headband */}
                    <path d="M35 46C43 40 81 40 89 46L87 54C78 49 46 49 37 54L35 46Z" fill={`url(#${uid}beatsBandGrad)`} />

                    {/* Headphone Ear Cups */}
                    <rect x="19" y="54" width="12" height="24" rx="6" fill="#00E2B5" />
                    <rect x="23" y="58" width="5" height="16" rx="2.5" fill="#7FFFE6" opacity="0.7" />
                    <rect x="93" y="54" width="12" height="24" rx="6" fill="#00E2B5" />
                    <rect x="96" y="58" width="5" height="16" rx="2.5" fill="#7FFFE6" opacity="0.7" />

                    {/* Arms */}
                    <motion.path
                        d={
                            mood === 'coverEyes'
                                ? 'M29 79C22 70 34 62 49 69'
                                : mood === 'wave' || mood === 'celebrate'
                                  ? 'M29 79C16 70 14 52 22 44'
                                  : 'M29 80C18 84 18 96 27 98'
                        }
                        stroke={LIMB}
                        strokeWidth="5.5"
                        strokeLinecap="round"
                        fill="none"
                        style={{ transformOrigin: '29px 80px' }}
                        animate={paused ? undefined : mood === 'walk' ? { rotate: [18, -18, 18] } : { rotate: [-4, 4, -4] }}
                        transition={{ duration: mood === 'walk' ? 0.62 : 1.8, repeat: Infinity }}
                    />
                    <motion.path
                        d={
                            mood === 'coverEyes' || mood === 'peek'
                                ? 'M95 79C102 70 90 62 75 69'
                                : mood === 'celebrate'
                                  ? 'M95 79C108 70 110 52 102 44'
                                  : 'M95 80C106 84 106 96 97 98'
                        }
                        stroke={LIMB}
                        strokeWidth="5.5"
                        strokeLinecap="round"
                        fill="none"
                        style={{ transformOrigin: '95px 80px' }}
                        animate={paused ? undefined : mood === 'walk' ? { rotate: [-18, 18, -18] } : { rotate: [4, -4, 4] }}
                        transition={{ duration: mood === 'walk' ? 0.62 : 1.8, repeat: Infinity }}
                    />

                    {/* Eyes */}
                    {mood === 'coverEyes' ? (
                        <>
                            <path d="M44 71H54" stroke="#09090b" strokeWidth="3" strokeLinecap="round" />
                            <path d="M70 71H80" stroke="#09090b" strokeWidth="3" strokeLinecap="round" />
                        </>
                    ) : (
                        <>
                            <motion.g animate={{ scaleY: blinking ? 0.12 : 1 }} style={{ transformOrigin: '49px 71px' }}>
                                <ellipse cx="49" cy="71" rx="8.5" ry="6.2" fill="#ffffff" />
                                <circle cx={50.5 + px} cy={71 + py} r="4.2" fill="#09090b" />
                                <circle cx={52 + px} cy={69.5 + py} r="1.4" fill="#ffffff" />
                            </motion.g>
                            <motion.g animate={{ scaleY: blinking && mood !== 'peek' ? 0.12 : 1 }} style={{ transformOrigin: '75px 71px' }}>
                                <ellipse cx="75" cy="71" rx="8.5" ry="6.2" fill="#ffffff" />
                                <circle cx={73.5 + px} cy={71 + py} r="4.2" fill="#09090b" />
                                <circle cx={75 + px} cy={69.5 + py} r="1.4" fill="#ffffff" />
                            </motion.g>
                        </>
                    )}

                    {/* Cheeks */}
                    <ellipse cx="39" cy="79" rx="5" ry="2.6" fill="#D926A9" opacity="0.45" />
                    <ellipse cx="85" cy="79" rx="5" ry="2.6" fill="#D926A9" opacity="0.45" />

                    {/* Happy Mouth */}
                    <path d="M54 81C54 87 70 87 70 81C70 79 66 79 62 80C58 79 54 79 54 81Z" fill="#09090b" />
                    <ellipse cx="62" cy="84.5" rx="4.2" ry="2" fill="#FF9ED6" />
                </motion.g>
            </g>
        </motion.svg>
    );
};

/* ─────────────────────────────────────────────────────────────────
   3. STAR & NEKO — Sarı 7-Köşeli Yıldız + Omzundaki Kedi (Teklif & Başarı)
───────────────────────────────────────────────────────────────── */
export const StarNekoMascot: React.FC<MascotProps> = ({
    mood = 'idle',
    direction = 'right',
    lookAt,
    size = 132,
    paused = false,
    className = '',
    onClick,
    label = 'Star & Neko',
}) => {
    // Gradient ids must differ per instance: a hidden copy would otherwise own them.
    const uid = useId();
    const blinking = useBlink(paused, 950);
    const { px, py } = usePupilOffset(lookAt, 2.5);
    const flip = direction === 'left' ? -1 : 1;

    return (
        <motion.svg
            width={size}
            height={size * 1.25}
            viewBox="0 0 140 175"
            fill="none"
            className={`select-none overflow-visible ${onClick ? 'cursor-pointer' : ''} ${className}`}
            onClick={onClick}
            role={onClick ? 'button' : 'img'}
            aria-label={label}
            whileHover={onClick && !paused ? { scale: 1.07 } : undefined}
            whileTap={onClick ? { scale: 0.94 } : undefined}
        >
            <defs>
                <linearGradient id={`${uid}starBodyGrad`} x1="36" y1="14" x2="108" y2="108" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFE96A" />
                    <stop offset="55%" stopColor="#FFC71F" />
                    <stop offset="100%" stopColor="#F09A00" />
                </linearGradient>
                <linearGradient id={`${uid}nekoGrad`} x1="20" y1="45" x2="52" y2="85" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#2A6562" />
                    <stop offset="100%" stopColor="#0D3433" />
                </linearGradient>
            </defs>

            <motion.ellipse
                cx="72"
                cy="167"
                rx="30"
                ry="5"
                fill="#09090b"
                opacity="0.12"
                style={{ transformOrigin: '72px 167px' }}
                animate={paused ? undefined : mood === 'walk' ? { scaleX: [1, 0.74, 1] } : { scaleX: [1, 0.88, 1] }}
                transition={{ duration: mood === 'walk' ? 0.62 : 2.8, repeat: Infinity }}
            />

            <g transform={`translate(70 0) scale(${flip} 1) translate(-70 0)`}>
                {/* Long Left Leg */}
                <motion.g
                    style={{ transformOrigin: '60px 104px' }}
                    animate={getLegAnim('left', mood, paused)}
                    transition={legTransition}
                >
                    <path d="M60 103V158" stroke={LIMB} strokeWidth="6" strokeLinecap="round" />
                    <path d="M48 156H63V164H50C48 164 48 160 48 156Z" fill={SHOE_TEAL} />
                </motion.g>

                {/* Long Right Leg */}
                <motion.g
                    style={{ transformOrigin: '84px 104px' }}
                    animate={getLegAnim('right', mood, paused)}
                    transition={legTransition}
                >
                    <path d="M84 103V158" stroke={LIMB} strokeWidth="6" strokeLinecap="round" />
                    <path d="M81 156H96C96 160 96 164 94 164H81V156Z" fill={SHOE_TEAL} />
                </motion.g>

                {/* Star + Neko Group */}
                <motion.g
                    style={{ transformOrigin: '72px 66px' }}
                    animate={getBodyAnimation(mood, paused)}
                    transition={getBodyTransition(mood)}
                >
                    {/* Right Arm */}
                    <motion.path
                        d={mood === 'wave' || mood === 'celebrate' ? 'M100 76C116 64 124 44 120 28' : 'M100 78C114 90 120 106 116 114'}
                        stroke={LIMB}
                        strokeWidth="6"
                        strokeLinecap="round"
                        fill="none"
                        style={{ transformOrigin: '100px 78px' }}
                        animate={
                            paused
                                ? undefined
                                : mood === 'wave' || mood === 'celebrate'
                                  ? { rotate: [-15, 22, -15] }
                                  : mood === 'walk'
                                    ? { rotate: [-18, 18, -18] }
                                    : { rotate: [-4, 4, -4] }
                        }
                        transition={{ duration: mood === 'walk' ? 0.62 : 1.3, repeat: Infinity }}
                    />

                    {/* Left Arm */}
                    <motion.path
                        d="M44 76C36 90 36 105 42 112"
                        stroke={LIMB}
                        strokeWidth="6"
                        strokeLinecap="round"
                        fill="none"
                        style={{ transformOrigin: '44px 76px' }}
                        animate={paused ? undefined : mood === 'walk' ? { rotate: [18, -18, 18] } : { rotate: [3, -3, 3] }}
                        transition={{ duration: mood === 'walk' ? 0.62 : 1.8, repeat: Infinity }}
                    />

                    {/* 7-Point Rounded Star Body */}
                    <path
                        d="M72 10 L84 36 L112 26 L100 54 L126 70 L98 83 L103 112 L75 97 L50 114 L52 84 L24 72 L48 54 L36 27 L63 36 Z"
                        fill={`url(#${uid}starBodyGrad)`}
                        stroke="#F4A800"
                        strokeWidth="2"
                        strokeLinejoin="round"
                    />

                    {/* Neko (Sleepy Dark Teal Cat on Left Shoulder) */}
                    <g transform="translate(-4, -2)">
                        <motion.path
                            d="M44 45C46 33 50 28 53 30"
                            stroke="#164A48"
                            strokeWidth="4.5"
                            strokeLinecap="round"
                            fill="none"
                            style={{ transformOrigin: '44px 45px' }}
                            animate={paused ? undefined : { rotate: [-12, 16, -12] }}
                            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        />
                        <ellipse cx="38" cy="66" rx="14" ry="12" transform="rotate(-18 38 66)" fill={`url(#${uid}nekoGrad)`} />
                        <circle cx="30" cy="58" r="10.5" fill={`url(#${uid}nekoGrad)`} />
                        {/* Cat ears */}
                        <path d="M22 52L21 43L29 48Z" fill="#164A48" />
                        <path d="M32 48L39 42L39 51Z" fill="#164A48" />
                        {/* Sleepy cat eyes */}
                        <path d="M25 58L28 59.5" stroke="#8CECE0" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M32 56.5L35 58" stroke="#8CECE0" strokeWidth="1.5" strokeLinecap="round" />
                        {/* Paws hugging the star */}
                        <ellipse cx="46" cy="70" rx="5" ry="3.5" fill="#0B2E2D" />
                        <ellipse cx="37" cy="77" rx="5" ry="3.5" fill="#0B2E2D" />
                    </g>

                    {/* Star Eyes */}
                    <motion.g animate={{ scaleY: blinking ? 0.12 : 1 }} style={{ transformOrigin: '64px 62px' }}>
                        <ellipse cx="64" cy="62" rx="7.5" ry="5.5" fill="#ffffff" />
                        <circle cx={65 + px} cy={62 + py} r="3.8" fill="#09090b" />
                        <circle cx={66.5 + px} cy={60.5 + py} r="1.3" fill="#ffffff" />
                    </motion.g>
                    <motion.g animate={{ scaleY: blinking ? 0.12 : 1 }} style={{ transformOrigin: '86px 62px' }}>
                        <ellipse cx="86" cy="62" rx="7.5" ry="5.5" fill="#ffffff" />
                        <circle cx={85 + px} cy={62 + py} r="3.8" fill="#09090b" />
                        <circle cx={86.5 + px} cy={60.5 + py} r="1.3" fill="#ffffff" />
                    </motion.g>

                    {/* Rosy Red Cheeks */}
                    <circle cx="56" cy="71" r="4.5" fill="#FF5A36" opacity="0.82" />
                    <circle cx="94" cy="71" r="4.5" fill="#FF5A36" opacity="0.82" />

                    {/* Joyful Smile */}
                    <path d="M70 70C70 75.5 80 75.5 80 70Z" fill="#09090b" />
                    <ellipse cx="75" cy="73.2" rx="2.6" ry="1.3" fill="#FF8AA6" />
                </motion.g>
            </g>
        </motion.svg>
    );
};

/* ─────────────────────────────────────────────────────────────────
   4. MINT — Nane-Turkuaz Yuvarlak Kare (Günlük Takip Rehberi)
───────────────────────────────────────────────────────────────── */
export const MintMascot: React.FC<MascotProps> = ({
    mood = 'idle',
    direction = 'right',
    size = 112,
    paused = false,
    className = '',
    onClick,
    label = 'Mint',
}) => {
    // Gradient ids must differ per instance: a hidden copy would otherwise own them.
    const uid = useId();
    const flip = direction === 'left' ? -1 : 1;

    return (
        <motion.svg
            width={size}
            height={size}
            viewBox="0 0 128 120"
            fill="none"
            className={`select-none overflow-visible ${onClick ? 'cursor-pointer' : ''} ${className}`}
            onClick={onClick}
            role={onClick ? 'button' : 'img'}
            aria-label={label}
            whileHover={onClick && !paused ? { scale: 1.07 } : undefined}
            whileTap={onClick ? { scale: 0.94 } : undefined}
        >
            <defs>
                <linearGradient id={`${uid}mintBodyGrad`} x1="30" y1="22" x2="98" y2="96" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#6BFFDF" />
                    <stop offset="55%" stopColor="#14E5BE" />
                    <stop offset="100%" stopColor="#00BA9B" />
                </linearGradient>
            </defs>

            <motion.ellipse
                cx="64"
                cy="112"
                rx="32"
                ry="5"
                fill="#09090b"
                opacity="0.12"
                style={{ transformOrigin: '64px 112px' }}
                animate={paused ? undefined : { scaleX: [1, 0.82, 1] }}
                transition={{ duration: mood === 'walk' ? 0.58 : 2.6, repeat: Infinity }}
            />

            <g transform={`translate(64 0) scale(${flip} 1) translate(-64 0)`}>
                {/* Short Cute Legs */}
                <motion.g
                    style={{ transformOrigin: '50px 92px' }}
                    animate={getLegAnim('left', mood, paused)}
                    transition={legTransition}
                >
                    <path d="M50 92V106" stroke={LIMB} strokeWidth="6" strokeLinecap="round" />
                    <rect x="42" y="103" width="12" height="6" rx="3" fill={SHOE_TEAL_DARK} />
                </motion.g>
                <motion.g
                    style={{ transformOrigin: '78px 92px' }}
                    animate={getLegAnim('right', mood, paused)}
                    transition={legTransition}
                >
                    <path d="M78 92V106" stroke={LIMB} strokeWidth="6" strokeLinecap="round" />
                    <rect x="74" y="103" width="12" height="6" rx="3" fill={SHOE_TEAL_DARK} />
                </motion.g>

                <motion.g
                    style={{ transformOrigin: '64px 62px' }}
                    animate={getBodyAnimation(mood, paused)}
                    transition={getBodyTransition(mood)}
                >
                    {/* Open Happy Arms */}
                    <motion.path
                        d={mood === 'wave' || mood === 'celebrate' ? 'M26 70C14 58 12 42 18 32' : 'M26 72C15 80 12 90 16 96'}
                        stroke={LIMB}
                        strokeWidth="6.5"
                        strokeLinecap="round"
                        fill="none"
                        style={{ transformOrigin: '26px 72px' }}
                        animate={paused ? undefined : mood === 'walk' ? { rotate: [20, -20, 20] } : { rotate: [-6, 10, -6] }}
                        transition={{ duration: mood === 'walk' ? 0.58 : 1.7, repeat: Infinity }}
                    />
                    <motion.path
                        d={mood === 'celebrate' ? 'M102 70C114 58 116 42 110 32' : 'M102 72C113 80 116 90 112 96'}
                        stroke={LIMB}
                        strokeWidth="6.5"
                        strokeLinecap="round"
                        fill="none"
                        style={{ transformOrigin: '102px 72px' }}
                        animate={paused ? undefined : mood === 'walk' ? { rotate: [-20, 20, -20] } : { rotate: [6, -10, 6] }}
                        transition={{ duration: mood === 'walk' ? 0.58 : 1.7, repeat: Infinity }}
                    />

                    {/* Soft Cushion Square */}
                    <rect x="24" y="24" width="80" height="72" rx="26" fill={`url(#${uid}mintBodyGrad)`} />
                    <ellipse cx="48" cy="36" rx="16" ry="5" fill="#ffffff" opacity="0.28" />

                    {/* Happy Squinting Eyes */}
                    <path d="M40 54C42 49 48 49 50 54" stroke="#09090b" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                    <path d="M78 54C80 49 86 49 88 54" stroke="#09090b" strokeWidth="3.5" strokeLinecap="round" fill="none" />

                    {/* Big Joyful Open Mouth */}
                    <path d="M52 61C52 74 76 74 76 61C76 58.5 70 59.5 64 59.5C58 59.5 52 58.5 52 61Z" fill="#09090b" />
                    <ellipse cx="64" cy="69" rx="6" ry="3" fill="#FF7CA8" />
                </motion.g>
            </g>
        </motion.svg>
    );
};

/* ─────────────────────────────────────────────────────────────────
   5. DUO — İkiz Turuncu Küreler (Analiz & İçgörü Gözcüsü)
───────────────────────────────────────────────────────────────── */
export const DuoMascot: React.FC<MascotProps> = ({
    mood = 'idle',
    direction = 'right',
    lookAt,
    size = 112,
    paused = false,
    className = '',
    onClick,
    label = 'Duo',
}) => {
    // Gradient ids must differ per instance: a hidden copy would otherwise own them.
    const uid = useId();
    const blinking = useBlink(paused, 1200);
    const { px, py } = usePupilOffset(lookAt, 2.5);
    const flip = direction === 'left' ? -1 : 1;

    return (
        <motion.svg
            width={size}
            height={size * 1.45}
            viewBox="0 0 116 168"
            fill="none"
            className={`select-none overflow-visible ${onClick ? 'cursor-pointer' : ''} ${className}`}
            onClick={onClick}
            role={onClick ? 'button' : 'img'}
            aria-label={label}
            whileHover={onClick && !paused ? { scale: 1.07 } : undefined}
            whileTap={onClick ? { scale: 0.94 } : undefined}
        >
            <defs>
                <radialGradient id={`${uid}duoTopGrad`} cx="42%" cy="34%" r="65%">
                    <stop offset="0%" stopColor="#FFB878" />
                    <stop offset="65%" stopColor="#FF853C" />
                    <stop offset="100%" stopColor="#DF5E14" />
                </radialGradient>
                <radialGradient id={`${uid}duoBotGrad`} cx="40%" cy="30%" r="68%">
                    <stop offset="0%" stopColor="#FFA95C" />
                    <stop offset="60%" stopColor="#FF7526" />
                    <stop offset="100%" stopColor="#D94F08" />
                </radialGradient>
            </defs>

            <motion.ellipse
                cx="58"
                cy="160"
                rx="26"
                ry="5"
                fill="#09090b"
                opacity="0.12"
                style={{ transformOrigin: '58px 160px' }}
                animate={paused ? undefined : mood === 'walk' ? { scaleX: [1, 0.77, 1] } : { scaleX: [1, 0.88, 1] }}
                transition={{ duration: mood === 'walk' ? 0.62 : 2.8, repeat: Infinity }}
            />

            <g transform={`translate(58 0) scale(${flip} 1) translate(-58 0)`}>
                {/* Long Legs */}
                <motion.g
                    style={{ transformOrigin: '48px 110px' }}
                    animate={getLegAnim('left', mood, paused)}
                    transition={legTransition}
                >
                    <path d="M48 109L40 151" stroke={LIMB} strokeWidth="6" strokeLinecap="round" />
                    <rect x="28" y="148" width="16" height="9" rx="4.5" fill={SHOE_TEAL} />
                </motion.g>
                <motion.g
                    style={{ transformOrigin: '68px 110px' }}
                    animate={getLegAnim('right', mood, paused)}
                    transition={legTransition}
                >
                    <path d="M68 109L76 151" stroke={LIMB} strokeWidth="6" strokeLinecap="round" />
                    <rect x="72" y="148" width="16" height="9" rx="4.5" fill={SHOE_TEAL} />
                </motion.g>

                {/* Lower Orb + Arms */}
                <motion.g
                    style={{ transformOrigin: '58px 86px' }}
                    animate={getBodyAnimation(mood, paused)}
                    transition={getBodyTransition(mood)}
                >
                    {/* Arms */}
                    <motion.path
                        d="M31 86C18 92 16 108 24 114"
                        stroke={LIMB}
                        strokeWidth="5.5"
                        strokeLinecap="round"
                        fill="none"
                        style={{ transformOrigin: '31px 86px' }}
                        animate={paused ? undefined : mood === 'walk' ? { rotate: [20, -20, 20] } : { rotate: [-4, 4, -4] }}
                        transition={{ duration: mood === 'walk' ? 0.62 : 1.8, repeat: Infinity }}
                    />
                    <motion.path
                        d={mood === 'wave' || mood === 'celebrate' ? 'M85 86C98 74 102 58 96 46' : 'M85 86C98 92 100 108 92 114'}
                        stroke={LIMB}
                        strokeWidth="5.5"
                        strokeLinecap="round"
                        fill="none"
                        style={{ transformOrigin: '85px 86px' }}
                        animate={paused ? undefined : mood === 'walk' ? { rotate: [-20, 20, -20] } : { rotate: [4, -4, 4] }}
                        transition={{ duration: mood === 'walk' ? 0.62 : 1.5, repeat: Infinity }}
                    />

                    {/* Lower Orange Orb */}
                    <circle cx="58" cy="86" r="28" fill={`url(#${uid}duoBotGrad)`} />

                    {/* Freckles */}
                    <circle cx="38" cy="85" r="1.4" fill="#9E3804" opacity="0.65" />
                    <circle cx="42" cy="88" r="1.2" fill="#9E3804" opacity="0.65" />
                    <circle cx="44" cy="84" r="1.2" fill="#9E3804" opacity="0.65" />
                    <circle cx="78" cy="85" r="1.4" fill="#9E3804" opacity="0.65" />
                    <circle cx="74" cy="88" r="1.2" fill="#9E3804" opacity="0.65" />
                    <circle cx="72" cy="84" r="1.2" fill="#9E3804" opacity="0.65" />

                    {/* Cyclops Wide Eye */}
                    <motion.g animate={{ scaleY: blinking ? 0.14 : 1 }} style={{ transformOrigin: '58px 79px' }}>
                        <ellipse cx="58" cy="79" rx="10" ry="6.2" fill="#ffffff" />
                        <circle cx={58 + px} cy={79 + py} r="4.4" fill="#09090b" />
                        <circle cx={59.5 + px} cy={77.5 + py} r="1.4" fill="#ffffff" />
                    </motion.g>

                    {/* Grinning Mouth with Teeth */}
                    <path d="M49 91C49 99 67 99 67 91Z" fill="#09090b" />
                    <rect x="53" y="91" width="10" height="2.6" rx="1" fill="#ffffff" />
                    <ellipse cx="58" cy="96" rx="4" ry="1.8" fill="#FF8AA6" />

                    {/* Upper Floating Mini Orb */}
                    <motion.g
                        animate={
                            paused
                                ? undefined
                                : {
                                      y: [0, -7, 0],
                                      rotate: [-5, 5, -5],
                                  }
                        }
                        style={{ transformOrigin: '58px 34px' }}
                        transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <circle cx="58" cy="34" r="22" fill={`url(#${uid}duoTopGrad)`} />
                        <motion.g animate={{ scaleY: blinking ? 0.14 : 1 }} style={{ transformOrigin: '52px 30px' }}>
                            <ellipse cx="52" cy="30" rx="8.5" ry="5.5" fill="#ffffff" />
                            <circle cx={50 + px * 0.8} cy={30 + py * 0.8} r="3.9" fill="#09090b" />
                            <circle cx={51.2 + px * 0.8} cy={28.5 + py * 0.8} r="1.2" fill="#ffffff" />
                        </motion.g>
                        <path d="M44 39C44 46 58 46 58 39Z" fill="#09090b" />
                        <rect x="47" y="39" width="7" height="2.2" rx="1" fill="#ffffff" />
                    </motion.g>
                </motion.g>
            </g>
        </motion.svg>
    );
};

/* ─────────────────────────────────────────────────────────────────
   6. TRI — Mor Üçgen + Dönen Turkuaz Hulahop (Kanban & Süreç Dinamosu)
───────────────────────────────────────────────────────────────── */
export const TriMascot: React.FC<MascotProps> = ({
    mood = 'idle',
    direction = 'right',
    lookAt,
    size = 118,
    paused = false,
    className = '',
    onClick,
    label = 'Tri',
}) => {
    // Gradient ids must differ per instance: a hidden copy would otherwise own them.
    const uid = useId();
    const blinking = useBlink(paused, 1550);
    const { px, py } = usePupilOffset(lookAt, 2.4);
    const flip = direction === 'left' ? -1 : 1;

    return (
        <motion.svg
            width={size}
            height={size * 1.18}
            viewBox="0 0 130 152"
            fill="none"
            className={`select-none overflow-visible ${onClick ? 'cursor-pointer' : ''} ${className}`}
            onClick={onClick}
            role={onClick ? 'button' : 'img'}
            aria-label={label}
            whileHover={onClick && !paused ? { scale: 1.07 } : undefined}
            whileTap={onClick ? { scale: 0.94 } : undefined}
        >
            <defs>
                <linearGradient id={`${uid}triBodyGrad`} x1="65" y1="20" x2="65" y2="112" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#B88CFF" />
                    <stop offset="55%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#6938DF" />
                </linearGradient>
            </defs>

            <motion.ellipse
                cx="65"
                cy="144"
                rx="32"
                ry="5"
                fill="#09090b"
                opacity="0.12"
                style={{ transformOrigin: '65px 144px' }}
                animate={paused ? undefined : mood === 'walk' ? { scaleX: [1, 0.75, 1] } : { scaleX: [1, 0.88, 1] }}
                transition={{ duration: mood === 'walk' ? 0.62 : 2.8, repeat: Infinity }}
            />

            <g transform={`translate(65 0) scale(${flip} 1) translate(-65 0)`}>
                {/* Legs with Teal Boots */}
                <motion.g
                    style={{ transformOrigin: '50px 108px' }}
                    animate={getLegAnim('left', mood, paused)}
                    transition={legTransition}
                >
                    <path d="M50 107V132" stroke={LIMB} strokeWidth="6" strokeLinecap="round" />
                    <rect x="42" y="128" width="13" height="12" rx="3" fill={SHOE_TEAL} />
                    <rect x="40" y="137" width="15" height="4" rx="2" fill={SHOE_TEAL_DARK} />
                </motion.g>
                <motion.g
                    style={{ transformOrigin: '80px 108px' }}
                    animate={getLegAnim('right', mood, paused)}
                    transition={legTransition}
                >
                    <path d="M80 107V132" stroke={LIMB} strokeWidth="6" strokeLinecap="round" />
                    <rect x="75" y="128" width="13" height="12" rx="3" fill={SHOE_TEAL} />
                    <rect x="75" y="137" width="15" height="4" rx="2" fill={SHOE_TEAL_DARK} />
                </motion.g>

                <motion.g
                    style={{ transformOrigin: '65px 72px' }}
                    animate={getBodyAnimation(mood, paused)}
                    transition={getBodyTransition(mood)}
                >
                    {/* Back half of dashed hula hoop */}
                    <motion.ellipse
                        cx="65"
                        cy="98"
                        rx="38"
                        ry="10"
                        stroke="#57FFE0"
                        strokeWidth="3.5"
                        strokeDasharray="10 7"
                        fill="none"
                        opacity="0.65"
                        animate={paused ? undefined : { strokeDashoffset: [0, -34], rotate: [-4, 4, -4] }}
                        style={{ transformOrigin: '65px 98px' }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
                    />

                    {/* Rounded Purple Triangle Body */}
                    <path
                        d="M57 26C61 19 69 19 73 26L112 96C116 103 111 112 103 112H27C19 112 14 103 18 96L57 26Z"
                        fill={`url(#${uid}triBodyGrad)`}
                    />

                    {/* Arms holding / spinning hoop */}
                    <motion.path
                        d={mood === 'celebrate' ? 'M35 80C22 66 20 48 28 38' : 'M38 82C26 88 26 98 38 100'}
                        stroke={LIMB}
                        strokeWidth="5.5"
                        strokeLinecap="round"
                        fill="none"
                        style={{ transformOrigin: '38px 82px' }}
                        animate={paused ? undefined : { rotate: [-8, 8, -8] }}
                        transition={{ duration: 1.1, repeat: Infinity }}
                    />
                    <motion.path
                        d={mood === 'wave' || mood === 'celebrate' ? 'M95 80C108 66 110 48 102 38' : 'M92 82C104 88 104 98 92 100'}
                        stroke={LIMB}
                        strokeWidth="5.5"
                        strokeLinecap="round"
                        fill="none"
                        style={{ transformOrigin: '92px 82px' }}
                        animate={paused ? undefined : { rotate: [8, -8, 8] }}
                        transition={{ duration: 1.1, repeat: Infinity }}
                    />

                    {/* Eyes */}
                    <motion.g animate={{ scaleY: blinking ? 0.12 : 1 }} style={{ transformOrigin: '53px 72px' }}>
                        <ellipse cx="53" cy="72" rx="7.8" ry="5.5" fill="#ffffff" />
                        <circle cx={54 + px} cy={72 + py} r="3.9" fill="#09090b" />
                        <circle cx={55.3 + px} cy={70.5 + py} r="1.2" fill="#ffffff" />
                    </motion.g>
                    <motion.g animate={{ scaleY: blinking ? 0.12 : 1 }} style={{ transformOrigin: '77px 72px' }}>
                        <ellipse cx="77" cy="72" rx="7.8" ry="5.5" fill="#ffffff" />
                        <circle cx={76 + px} cy={72 + py} r="3.9" fill="#09090b" />
                        <circle cx={77.3 + px} cy={70.5 + py} r="1.2" fill="#ffffff" />
                    </motion.g>

                    {/* Pink Cheeks & Smile */}
                    <ellipse cx="44" cy="80" rx="4.8" ry="2.5" fill="#FF7AD9" opacity="0.7" />
                    <ellipse cx="86" cy="80" rx="4.8" ry="2.5" fill="#FF7AD9" opacity="0.7" />
                    <path d="M59 80C59 86 71 86 71 80Z" fill="#09090b" />
                    <ellipse cx="65" cy="83.5" rx="3" ry="1.4" fill="#FF9ED6" />

                    {/* Front arc of spinning dashed hula hoop */}
                    <motion.path
                        d="M27 98A38 10 0 0 0 103 98"
                        stroke="#57FFE0"
                        strokeWidth="4"
                        strokeDasharray="11 7"
                        strokeLinecap="round"
                        fill="none"
                        animate={paused ? undefined : { strokeDashoffset: [0, -36] }}
                        transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
                    />
                </motion.g>
            </g>
        </motion.svg>
    );
};

export const MascotAvatar: React.FC<MascotProps & { id: MascotId }> = ({ id, ...props }) => {
    switch (id) {
        case 'bot':
            return <BotMascot {...props} />;
        case 'beats':
            return <BeatsMascot {...props} />;
        case 'star':
            return <StarNekoMascot {...props} />;
        case 'mint':
            return <MintMascot {...props} />;
        case 'duo':
            return <DuoMascot {...props} />;
        case 'tri':
            return <TriMascot {...props} />;
    }
};
