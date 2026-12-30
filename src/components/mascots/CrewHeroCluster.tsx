import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    BotMascot,
    BeatsMascot,
    StarNekoMascot,
    MintMascot,
    DuoMascot,
    TriMascot,
    type MascotId,
} from './MascotCharacters';
import { useLanguage } from '../../lib/i18n';

interface CrewHeroClusterProps {
    className?: string;
    compact?: boolean;
}

const CREW_TIPS: Record<MascotId, { tr: string; en: string }> = {
    bot: { tr: 'ATS puanını tarayıcıda hesaplarım!', en: 'I score your ATS locally in-browser!' },
    beats: { tr: 'Mülakat ritmini birlikte tutalım!', en: "Let's keep your interview rhythm!" },
    star: { tr: 'Yeni teklifleri kutlamaya hazırım!', en: 'Ready to celebrate your next offer!' },
    mint: { tr: 'Takip hatırlatmaların bende!', en: 'I keep track of your follow-ups!' },
    duo: { tr: 'Dönüşüm oranlarını analiz ediyorum!', en: 'Analyzing your conversion trends!' },
    tri: { tr: 'Kanban akışını pürüzsüz çeviririm!', en: 'Spinning your Kanban flow smoothly!' },
};

/**
 * Interactive LottieFiles-style hero mascot cluster:
 * all 6+1 characters arranged in the signature overlapping silhouette,
 * tracking the cursor and reacting with a bounce + speech bubble on click.
 */
export const CrewHeroCluster: React.FC<CrewHeroClusterProps> = ({ className = '', compact = false }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [lookAt, setLookAt] = useState({ x: 0, y: 0 });
    const [activeTip, setActiveTip] = useState<MascotId | null>(null);
    const { lang } = useLanguage();

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        setLookAt({ x, y });
    };

    const handleTrigger = (id: MascotId) => {
        setActiveTip(prev => (prev === id ? null : id));
    };

    const scale = compact ? 0.72 : 1;

    return (
        <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setLookAt({ x: 0, y: 0 })}
            className={`relative select-none ${className}`}
            style={{
                width: '100%',
                maxWidth: compact ? 380 : 540,
                height: compact ? 250 : 340,
            }}
        >
            {/* Interactive speech bubble */}
            <AnimatePresence>
                {activeTip && (
                    <motion.div
                        key={activeTip}
                        initial={{ opacity: 0, y: 8, scale: 0.92 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.94 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                        className="absolute -top-2 left-1/2 -translate-x-1/2 z-30 rounded-2xl border border-[#e4e4e7] bg-white px-4 py-2 text-xs font-semibold text-[#09090b] shadow-lg whitespace-nowrap"
                    >
                        {CREW_TIPS[activeTip][lang]}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Stage canvas scaled cleanly */}
            <div className="relative w-full h-full flex items-end justify-center">
                {/* Back center: Star & Neko */}
                <motion.div
                    initial={{ opacity: 0, y: 24, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.08 }}
                    className="absolute z-10"
                    style={{ left: '29%', bottom: compact ? 42 : 56 }}
                >
                    <StarNekoMascot
                        size={Math.round(168 * scale)}
                        lookAt={lookAt}
                        mood={activeTip === 'star' ? 'celebrate' : 'idle'}
                        onClick={() => handleTrigger('star')}
                    />
                </motion.div>

                {/* Back left: Beats (Pink headphones) */}
                <motion.div
                    initial={{ opacity: 0, y: 28, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.14 }}
                    className="absolute z-15"
                    style={{ left: '14%', bottom: compact ? 10 : 14 }}
                >
                    <BeatsMascot
                        size={Math.round(140 * scale)}
                        lookAt={lookAt}
                        mood={activeTip === 'beats' ? 'celebrate' : 'idle'}
                        onClick={() => handleTrigger('beats')}
                    />
                </motion.div>

                {/* Back right: Tri (Purple triangle with spinning hoop) */}
                <motion.div
                    initial={{ opacity: 0, y: 28, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.2 }}
                    className="absolute z-15"
                    style={{ right: '4%', bottom: compact ? 8 : 12 }}
                >
                    <TriMascot
                        size={Math.round(144 * scale)}
                        lookAt={lookAt}
                        mood={activeTip === 'tri' ? 'celebrate' : 'idle'}
                        onClick={() => handleTrigger('tri')}
                    />
                </motion.div>

                {/* Mid right: Duo (Twin orange orbs) */}
                <motion.div
                    initial={{ opacity: 0, y: 28, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.24 }}
                    className="absolute z-20"
                    style={{ right: '20%', bottom: compact ? 6 : 10 }}
                >
                    <DuoMascot
                        size={Math.round(132 * scale)}
                        lookAt={lookAt}
                        mood={activeTip === 'duo' ? 'celebrate' : 'idle'}
                        onClick={() => handleTrigger('duo')}
                    />
                </motion.div>

                {/* Front left: Bot (Blue robot) */}
                <motion.div
                    initial={{ opacity: 0, y: 24, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 22, delay: 0.28 }}
                    className="absolute z-25"
                    style={{ left: '2%', bottom: compact ? 6 : 10 }}
                >
                    <BotMascot
                        size={Math.round(118 * scale)}
                        lookAt={lookAt}
                        mood={activeTip === 'bot' ? 'wave' : 'idle'}
                        onClick={() => handleTrigger('bot')}
                    />
                </motion.div>

                {/* Front center: Mint (Teal cushion) */}
                <motion.div
                    initial={{ opacity: 0, y: 24, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 22, delay: 0.32 }}
                    className="absolute z-25"
                    style={{ left: '36%', bottom: compact ? 4 : 8 }}
                >
                    <MintMascot
                        size={Math.round(128 * scale)}
                        lookAt={lookAt}
                        mood={activeTip === 'mint' ? 'celebrate' : 'idle'}
                        onClick={() => handleTrigger('mint')}
                    />
                </motion.div>
            </div>
        </div>
    );
};
