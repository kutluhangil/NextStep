import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Globe } from 'lucide-react';
import { BrandMark } from '../common/BrandMark';
import { BotMascot, BeatsMascot, MintMascot, StarNekoMascot, type MascotMood } from '../mascots';
import { useLanguage } from '../../lib/i18n';

interface AuthShellProps {
    title: string;
    subtitle: string;
    mascotMood?: MascotMood;
    mascotLook?: { x: number; y: number };
    mascotCaption?: string;
    children: React.ReactNode;
}

export const AuthShell: React.FC<AuthShellProps> = ({
    title,
    subtitle,
    mascotMood = 'idle',
    mascotLook = { x: 0.4, y: 0 },
    mascotCaption,
    children,
}) => {
    const { lang, setLang } = useLanguage();

    return (
        <div className="min-h-screen w-full bg-[#fafafa] text-[#09090b] flex flex-col">
            {/* Top Bar */}
            <header className="w-full px-5 sm:px-8 py-4 flex items-center justify-between max-w-[1200px] mx-auto">
                <Link to="/" className="inline-flex items-center gap-3 group">
                    <BrandMark size={28} />
                </Link>
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
                        className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#e4e4e7] bg-white px-3 py-1.5 text-xs font-semibold text-[#18181b] hover:bg-[#f4f4f5] transition-colors cursor-pointer"
                    >
                        <Globe className="w-3.5 h-3.5 text-[#71717a]" />
                        {lang === 'tr' ? 'TR' : 'EN'}
                    </button>
                    <Link
                        to="/"
                        className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#e4e4e7] bg-white px-3 py-1.5 text-xs font-semibold text-[#52525b] hover:text-[#09090b] hover:bg-[#f4f4f5] transition-colors"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">{lang === 'tr' ? 'Ana sayfa' : 'Home'}</span>
                    </Link>
                </div>
            </header>

            {/* Centered Two-Column Card */}
            <div className="flex-1 flex items-center justify-center px-4 sm:px-6 py-6 sm:py-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="w-full max-w-[960px] rounded-[30px] border border-[#e4e4e7] bg-white shadow-[0_20px_60px_-24px_rgba(9,9,11,0.12)] overflow-hidden grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr]"
                >
                    {/* Left Visual Mascot Panel (LottieFiles Dark/Mint Aesthetic) */}
                    <div className="relative bg-[#09090b] text-white p-7 sm:p-10 flex flex-col justify-between overflow-hidden min-h-[240px] lg:min-h-[540px]">
                        {/* Subtle ambient glow */}
                        <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#009f93]/25 blur-3xl" />
                        <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#9b6bff]/20 blur-3xl" />

                        <div className="relative z-10">
                            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-[11px] font-semibold text-[#00ddb3]">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#00ddb3]" />
                                NextStep Crew
                            </span>
                            <h2 className="mt-4 font-display font-bold text-[24px] sm:text-[28px] tracking-tight leading-[1.15]">
                                {lang === 'tr'
                                    ? 'Kariyer yolculuğunda seni bekleyen canlı ekip.'
                                    : 'Your lively crew is waiting inside.'}
                            </h2>
                            <p className="mt-2 text-[13.5px] text-zinc-400 leading-relaxed max-w-[320px]">
                                {mascotCaption ||
                                    (lang === 'tr'
                                        ? 'Giriş yapınca başvurularını, Kanban akışını ve ATS skorunu birlikte takip edelim.'
                                        : 'Sign in to track applications, Kanban stages, and your local ATS score together.')}
                            </p>
                        </div>

                        {/* Reactive Mascot Trio */}
                        <div className="relative z-10 mt-6 lg:mt-10 flex items-end justify-center gap-1 sm:gap-2">
                            <BotMascot size={92} mood={mascotMood} lookAt={mascotLook} />
                            <BeatsMascot size={96} mood={mascotMood} lookAt={mascotLook} />
                            <MintMascot size={82} mood={mascotMood === 'coverEyes' ? 'idle' : mascotMood} lookAt={mascotLook} />
                            <div className="hidden sm:block">
                                <StarNekoMascot size={98} mood={mascotMood === 'coverEyes' ? 'idle' : mascotMood} lookAt={mascotLook} />
                            </div>
                        </div>
                    </div>

                    {/* Right Form Area */}
                    <div className="p-7 sm:p-10 flex flex-col justify-center">
                        <div className="mb-6">
                            <h1 className="font-display font-bold text-[28px] sm:text-[32px] tracking-[-0.03em] text-[#09090b] leading-tight">
                                {title}
                            </h1>
                            <p className="mt-1.5 text-[14.5px] text-[#71717a]">{subtitle}</p>
                        </div>
                        {children}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};
