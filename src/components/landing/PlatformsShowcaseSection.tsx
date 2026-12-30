import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BotMascot, BeatsMascot, StarNekoMascot, DuoMascot, TriMascot } from '../mascots';
import { useLanguage } from '../../lib/i18n';

const PLATFORMS = [
    'LinkedIn',
    'Kariyer.net',
    'Indeed',
    'Glassdoor',
    'Wellfound',
    'Greenhouse',
    'Lever',
    'Workday',
    'GitHub Jobs',
    'RemoteOK',
];

export const PlatformsShowcaseSection: React.FC = () => {
    const scrollerRef = useRef<HTMLDivElement>(null);
    const { lang } = useLanguage();

    const scroll = (dir: -1 | 1) => {
        scrollerRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });
    };

    const cards = lang === 'tr'
        ? [
              {
                  tag: 'Takip',
                  title: 'Tek bakışta tüm süreç',
                  sub: 'Şirket, maaş, İK kişisi ve takip tarihi tek kartta.',
                  bg: 'bg-[#FFF9E6]',
                  footerBg: 'bg-white/90 text-[#09090b]',
                  accent: '#F59E0B',
                  mascot: <StarNekoMascot size={118} mood="wave" />,
              },
              {
                  tag: 'Kanban',
                  title: '10 aşamalı sürükle-takip',
                  sub: 'Başvurudan teklife kadar her adımı net gör.',
                  bg: 'bg-[#12121A]',
                  footerBg: 'bg-[#1C1C26] text-white',
                  accent: '#9B6BFF',
                  mascot: <TriMascot size={116} mood="idle" />,
              },
              {
                  tag: 'ATS Analiz',
                  title: 'PDF CV puanlayıcı',
                  sub: 'Tarayıcı içinde anında 5 eksenli uyumluluk skoru.',
                  bg: 'bg-[#E6F2FF]',
                  footerBg: 'bg-white/90 text-[#09090b]',
                  accent: '#2D7FF9',
                  mascot: <BotMascot size={112} mood="scan" />,
              },
              {
                  tag: 'Mülakat',
                  title: 'Hiçbir görüşmeyi kaçırma',
                  sub: 'Mülakat notları, vaka linkleri ve zamanında hatırlatma.',
                  bg: 'bg-[#FFEAF7]',
                  footerBg: 'bg-white/90 text-[#09090b]',
                  accent: '#EC4899',
                  mascot: <BeatsMascot size={112} mood="idle" />,
              },
              {
                  tag: 'Analiz',
                  title: 'Dönüşüm içgörüleri',
                  sub: 'Hangi platform ve CV sürümü daha çok dönüş alıyor?',
                  bg: 'bg-[#FFF0E5]',
                  footerBg: 'bg-white/90 text-[#09090b]',
                  accent: '#F97316',
                  mascot: <DuoMascot size={102} mood="idle" />,
              },
          ]
        : [
              {
                  tag: 'Tracking',
                  title: 'Every detail at a glance',
                  sub: 'Company, salary range, recruiter, and follow-up date.',
                  bg: 'bg-[#FFF9E6]',
                  footerBg: 'bg-white/90 text-[#09090b]',
                  accent: '#F59E0B',
                  mascot: <StarNekoMascot size={118} mood="wave" />,
              },
              {
                  tag: 'Kanban',
                  title: '10-stage pipeline view',
                  sub: 'Move cleanly from applied to signed offer.',
                  bg: 'bg-[#12121A]',
                  footerBg: 'bg-[#1C1C26] text-white',
                  accent: '#9B6BFF',
                  mascot: <TriMascot size={116} mood="idle" />,
              },
              {
                  tag: 'ATS Audit',
                  title: 'In-browser PDF scorer',
                  sub: 'Instant 5-axis ATS score without leaving your browser.',
                  bg: 'bg-[#E6F2FF]',
                  footerBg: 'bg-white/90 text-[#09090b]',
                  accent: '#2D7FF9',
                  mascot: <BotMascot size={112} mood="scan" />,
              },
              {
                  tag: 'Interviews',
                  title: 'Never miss a follow-up',
                  sub: 'Interview notes, case links, and gentle reminders.',
                  bg: 'bg-[#FFEAF7]',
                  footerBg: 'bg-white/90 text-[#09090b]',
                  accent: '#EC4899',
                  mascot: <BeatsMascot size={112} mood="idle" />,
              },
              {
                  tag: 'Analytics',
                  title: 'Conversion insights',
                  sub: 'See which platforms and CV versions convert best.',
                  bg: 'bg-[#FFF0E5]',
                  footerBg: 'bg-white/90 text-[#09090b]',
                  accent: '#F97316',
                  mascot: <DuoMascot size={102} mood="idle" />,
              },
          ];

    return (
        <section className="py-14 sm:py-20 bg-white">
            <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
                {/* Platform Trust Bar */}
                <p className="text-center text-[14px] font-medium text-[#71717a] mb-6">
                    {lang === 'tr'
                        ? 'Tüm iş arama kanallarından yaptığın başvuruları tek çatı altında topla'
                        : 'Track applications coming from every job board and career portal in one place'}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mb-14">
                    {PLATFORMS.map(name => (
                        <span
                            key={name}
                            className="font-display font-bold text-[15px] tracking-tight text-[#a1a1aa] hover:text-[#52525b] transition-colors select-none"
                        >
                            {name}
                        </span>
                    ))}
                </div>

                {/* Horizontal Showcase Carousel (LottieFiles Section 2) */}
                <div
                    ref={scrollerRef}
                    className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {cards.map(c => (
                        <div
                            key={c.title}
                            className={`snap-start shrink-0 w-[285px] sm:w-[310px] h-[380px] rounded-[26px] ${c.bg} border border-[#e4e4e7]/70 overflow-hidden flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1`}
                        >
                            <div className="p-5 flex items-center justify-between">
                                <span
                                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider bg-white/90 text-[#09090b] shadow-xs"
                                >
                                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: c.accent }} />
                                    {c.tag}
                                </span>
                            </div>

                            <div className="flex-1 flex items-center justify-center px-4">
                                {c.mascot}
                            </div>

                            <div className={`px-5 py-4 backdrop-blur-sm ${c.footerBg}`}>
                                <div className="font-display font-bold text-[16px] leading-snug">{c.title}</div>
                                <div className="text-[12.5px] opacity-75 mt-1 leading-relaxed">{c.sub}</div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-4 flex justify-end gap-2">
                    <button
                        type="button"
                        onClick={() => scroll(-1)}
                        aria-label="Scroll left"
                        className="w-10 h-10 rounded-full border border-[#e4e4e7] bg-white flex items-center justify-center text-[#52525b] hover:text-[#09090b] hover:border-[#a1a1aa] transition-colors cursor-pointer"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                        type="button"
                        onClick={() => scroll(1)}
                        aria-label="Scroll right"
                        className="w-10 h-10 rounded-full border border-[#e4e4e7] bg-white flex items-center justify-center text-[#52525b] hover:text-[#09090b] hover:border-[#a1a1aa] transition-colors cursor-pointer"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </section>
    );
};
