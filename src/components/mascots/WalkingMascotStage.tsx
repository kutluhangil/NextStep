import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pause, Play, Sparkles } from 'lucide-react';
import { MascotAvatar, type MascotId, type MascotMood } from './MascotCharacters';
import { useAppStore } from '../../store/useAppStore';
import { useLanguage } from '../../lib/i18n';
import { useDark } from '../../hooks/useDark';

interface WalkerState {
    id: MascotId;
    x: number; // percentage 4..90
    dir: 'left' | 'right';
    speed: number; // pct per second
    mood: MascotMood;
    nextSwitch: number;
    size: number;
}

interface WalkingMascotStageProps {
    roster?: MascotId[];
    height?: number;
    contextTips?: { tr: string[]; en: string[] };
    compact?: boolean;
    className?: string;
}

const DEFAULT_ROSTER: MascotId[] = ['bot', 'beats', 'star', 'mint', 'duo', 'tri'];

const BASE_SIZES: Record<MascotId, number> = {
    bot: 64,
    beats: 66,
    star: 74,
    mint: 64,
    duo: 62,
    tri: 68,
};

function createInitialWalkers(roster: MascotId[], compact: boolean): WalkerState[] {
    const scale = compact ? 0.82 : 1;
    const now = performance.now();
    return roster.map((id, i) => {
        const span = 82 / Math.max(roster.length, 1);
        return {
            id,
            x: 6 + i * span + (i % 2 === 0 ? 1 : 3),
            dir: i % 2 === 0 ? 'right' : 'left',
            speed: 4.8 + (i % 3) * 1.4,
            mood: i % 3 === 1 ? 'idle' : 'walk',
            nextSwitch: now + 2200 + i * 900,
            size: Math.round(BASE_SIZES[id] * scale),
        };
    });
}

/**
 * Living animated playground inside the authenticated NextStep app:
 * Mascots genuinely walk back and forth with arm/leg walk cycles, pause to wave,
 * react to clicks with a celebratory jump, and speak real application insights.
 */
export const WalkingMascotStage: React.FC<WalkingMascotStageProps> = ({
    roster = DEFAULT_ROSTER,
    height = 122,
    contextTips,
    compact = false,
    className = '',
}) => {
    const mascotMode = useAppStore(s => s.mascotMode);
    const setMascotMode = useAppStore(s => s.setMascotMode);
    const applications = useAppStore(s => s.applications);
    const cvAnalysis = useAppStore(s => s.cvAnalysis);
    const { lang } = useLanguage();
    const isDark = useDark();

    const [walkers, setWalkers] = useState<WalkerState[]>(() => createInitialWalkers(roster, compact));
    const [bubble, setBubble] = useState<{ id: MascotId; text: string } | null>(null);
    const [reducedMotion, setReducedMotion] = useState(
        () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
    const [tipIndex, setTipIndex] = useState(0);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    const isPaused = mascotMode === 'calm' || reducedMotion;

    // Real walk / patrol loop
    useEffect(() => {
        if (mascotMode !== 'active' || reducedMotion) return;
        let rafId = 0;
        let last = performance.now();

        const step = (now: number) => {
            const dt = Math.min((now - last) / 1000, 0.08);
            last = now;

            setWalkers(prev =>
                prev.map(w => {
                    let { x, dir, mood, nextSwitch } = w;
                    if (mood === 'walk') {
                        x += (dir === 'right' ? 1 : -1) * w.speed * dt;
                        if (x >= 88) {
                            x = 88;
                            dir = 'left';
                        } else if (x <= 4) {
                            x = 4;
                            dir = 'right';
                        }
                    }

                    if (now >= nextSwitch) {
                        if (mood === 'celebrate') {
                            mood = 'walk';
                            nextSwitch = now + 4000 + Math.random() * 3500;
                        } else if (mood === 'walk') {
                            mood = Math.random() < 0.45 ? 'wave' : 'idle';
                            nextSwitch = now + 1800 + Math.random() * 2200;
                        } else {
                            mood = 'walk';
                            if (Math.random() < 0.35) {
                                dir = dir === 'right' ? 'left' : 'right';
                            }
                            nextSwitch = now + 3800 + Math.random() * 4200;
                        }
                    }
                    return { ...w, x, dir, mood, nextSwitch };
                })
            );

            rafId = requestAnimationFrame(step);
        };

        rafId = requestAnimationFrame(step);
        return () => cancelAnimationFrame(rafId);
    }, [mascotMode, reducedMotion]);

    if (mascotMode === 'hidden') return null;

    const getDynamicTips = (): string[] => {
        if (contextTips) return contextTips[lang];
        const total = applications.length;
        const offers = applications.filter(a => a.status === 'Teklif Alındı' || a.status === 'Olumlu').length;
        const today = new Date().toISOString().split('T')[0];
        const dueFollowUps = applications.filter(a => a.followUpDate && a.followUpDate <= today).length;
        const interviews = applications.filter(a =>
            ['Görüşme Bekleniyor', 'Teknik Mülakat', 'İK Mülakatı'].includes(a.status)
        ).length;

        if (lang === 'tr') {
            const list: string[] = [];
            if (dueFollowUps > 0) list.push(`Bugün takip zamanı gelen ${dueFollowUps} başvurun var!`);
            if (offers > 0) list.push(`${offers} olumlu/teklif sonucun var — süpersin!`);
            if (interviews > 0) list.push(`${interviews} aktif mülakat sürecin devam ediyor.`);
            if (cvAnalysis) list.push(`Son ATS CV skorun ${cvAnalysis.atsScore}/100!`);
            if (total === 0) list.push('İlk başvurunu ekle, birlikte takip edelim!');
            else list.push(`Toplam ${total} başvuruyu tek ekranda yönetiyorsun.`);
            return list;
        }
        const list: string[] = [];
        if (dueFollowUps > 0) list.push(`${dueFollowUps} follow-up(s) due today!`);
        if (offers > 0) list.push(`${offers} positive/offer outcome(s) — awesome!`);
        if (interviews > 0) list.push(`${interviews} active interview stage(s) running.`);
        if (cvAnalysis) list.push(`Latest ATS CV score: ${cvAnalysis.atsScore}/100!`);
        if (total === 0) list.push('Add your first application to kick off!');
        else list.push(`Tracking ${total} applications in one calm hub.`);
        return list;
    };

    const handleMascotClick = (id: MascotId) => {
        const tips = getDynamicTips();
        const text = tips[tipIndex % tips.length];
        setTipIndex(i => i + 1);

        setWalkers(prev =>
            prev.map(w =>
                w.id === id ? { ...w, mood: 'celebrate', nextSwitch: performance.now() + 2200 } : w
            )
        );
        setBubble({ id, text });
    };

    return (
        <div
            className={`relative w-full overflow-hidden rounded-[22px] border transition-colors ${
                isDark
                    ? 'bg-[#141416] border-[#27272a]'
                    : 'bg-gradient-to-b from-[#fafafa] via-[#ffffff] to-[#f4f4f5] border-[#e4e4e7]'
            } ${className}`}
            style={{ height }}
        >
            {/* Subtle ground track & decorative dots */}
            <div
                className="pointer-events-none absolute inset-x-4 bottom-3 h-px"
                style={{
                    background: isDark
                        ? 'linear-gradient(90deg, transparent, rgba(0,201,167,0.35), transparent)'
                        : 'linear-gradient(90deg, transparent, rgba(0,159,147,0.28), transparent)',
                }}
            />
            <div className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                    backgroundImage: isDark
                        ? 'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)'
                        : 'radial-gradient(rgba(9,9,11,0.05) 1px, transparent 1px)',
                    backgroundSize: '18px 18px',
                }}
            />

            {/* Top controls pill */}
            <div className="absolute top-2.5 right-3 z-20 flex items-center gap-1.5">
                <span
                    className={`hidden sm:inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                        isDark ? 'bg-white/5 text-zinc-400' : 'bg-black/[0.04] text-zinc-500'
                    }`}
                >
                    <Sparkles className="w-3 h-3 text-[#009f93]" />
                    {lang === 'tr' ? 'Karakterlere tıkla' : 'Click any mascot'}
                </span>
                <button
                    type="button"
                    onClick={() => setMascotMode(mascotMode === 'active' ? 'calm' : 'active')}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                        isDark
                            ? 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700'
                            : 'bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50'
                    }`}
                    title={
                        mascotMode === 'active'
                            ? lang === 'tr'
                                ? 'Yürüyüşü duraklat'
                                : 'Pause walking'
                            : lang === 'tr'
                              ? 'Yürüyüşü başlat'
                              : 'Resume walking'
                    }
                >
                    {mascotMode === 'active' ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                    <span>
                        {mascotMode === 'active'
                            ? lang === 'tr'
                                ? 'Canlı'
                                : 'Live'
                            : lang === 'tr'
                              ? 'Sakin'
                              : 'Calm'}
                    </span>
                </button>
            </div>

            {/* Active speech bubble */}
            <AnimatePresence>
                {bubble && (
                    <motion.button
                        type="button"
                        key={`${bubble.id}-${bubble.text}`}
                        initial={{ opacity: 0, y: 6, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.95 }}
                        onClick={() => setBubble(null)}
                        className={`absolute top-2.5 left-3 z-30 max-w-[72%] truncate rounded-full border px-3.5 py-1.5 text-xs font-semibold shadow-sm ${
                            isDark
                                ? 'bg-[#18181b] border-[#00c9a7]/40 text-white'
                                : 'bg-white border-[#009f93]/35 text-[#09090b]'
                        }`}
                    >
                        {bubble.text}
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Walking Characters */}
            {walkers.map(w => (
                <div
                    key={w.id}
                    className="absolute bottom-2.5 will-change-transform"
                    style={{
                        left: `${w.x}%`,
                        transform: 'translateX(-50%)',
                        zIndex: w.mood === 'celebrate' ? 18 : 10,
                    }}
                >
                    <MascotAvatar
                        id={w.id}
                        mood={isPaused ? 'idle' : w.mood}
                        direction={w.dir}
                        size={w.size}
                        paused={isPaused}
                        onClick={() => handleMascotClick(w.id)}
                    />
                </div>
            ))}
        </div>
    );
};
