import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';
import { MintMascot, StarNekoMascot, BotMascot } from '../mascots';
import { useLanguage } from '../../lib/i18n';

export const FinalCtaSection: React.FC = () => {
    const { lang } = useLanguage();
    const navigate = useNavigate();
    const isAuthenticated = useAppStore(s => s.isAuthenticated);

    return (
        <section className="py-12 sm:py-20 px-4 sm:px-8 bg-[#f4f4f5]">
            {/* LottieFiles Section 11: Crisp white card with floating mint geometric shapes */}
            <div className="mx-auto max-w-[1240px] rounded-[32px] bg-white border border-[#e4e4e7] px-7 sm:px-14 py-12 sm:py-16 relative overflow-hidden min-h-[340px] flex flex-col justify-between">
                <div className="relative z-10 max-w-[520px]">
                    <h2
                        className="font-display font-bold tracking-[-0.04em] text-[#09090b] leading-[1.06]"
                        style={{ fontSize: 'clamp(34px, 4.5vw, 54px)' }}
                    >
                        {lang === 'tr' ? 'Planla, takip et ve teklifi kap.' : 'Plan, track, and land the offer.'}
                    </h2>
                    <p className="mt-3 text-[16px] text-[#52525b]">
                        {lang === 'tr'
                            ? 'Başvurularına netlik, mülakatlarına tempo kat. Tamamen ücretsiz başla.'
                            : 'Bring clarity and momentum to your job search. Start free in seconds.'}
                    </p>
                    <button
                        type="button"
                        onClick={() => navigate(isAuthenticated ? '/dashboard' : '/register')}
                        className="mt-7 ns-btn-teal px-6 py-3.5 text-[15px] cursor-pointer"
                    >
                        {isAuthenticated
                            ? lang === 'tr'
                                ? 'Panelime Git'
                                : 'Open Dashboard'
                            : lang === 'tr'
                              ? 'Ücretsiz başla!'
                              : "Get started — it's free!"}
                    </button>
                </div>

                {/* Mint geometric shapes + waving NextStep Crew on bottom right */}
                <div className="pointer-events-none hidden md:block absolute right-0 bottom-0 w-[56%] h-full">
                    <motion.div
                        animate={{ y: [0, -8, 0], rotate: [-14, -10, -14] }}
                        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute right-[44%] bottom-4 w-24 h-24 rounded-full bg-[#b2fceb]"
                    />
                    <motion.div
                        animate={{ y: [0, -12, 0], rotate: [16, 22, 16] }}
                        transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute right-[26%] bottom-16 w-28 h-28 rounded-[28px] bg-[#64f7da]"
                    />
                    <motion.div
                        animate={{ y: [0, -10, 0], rotate: [-8, -2, -8] }}
                        transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute right-[4%] bottom-4 w-36 h-36 rounded-[36px] bg-[#3df2ce]"
                    />
                    <motion.div
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute right-[18%] top-12 w-20 h-20 rounded-[22px] bg-[#c9fef2]"
                    />

                    {/* Waving mascots peeking over the mint shapes */}
                    <div className="absolute right-8 bottom-3 flex items-end gap-2">
                        <BotMascot size={82} mood="wave" />
                        <MintMascot size={86} mood="celebrate" />
                        <StarNekoMascot size={98} mood="wave" />
                    </div>
                </div>
            </div>
        </section>
    );
};
