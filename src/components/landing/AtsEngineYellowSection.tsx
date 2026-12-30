import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ScanSearch, Gauge, SplitSquareVertical, Lightbulb } from 'lucide-react';
import { BotMascot } from '../mascots';
import { useLanguage } from '../../lib/i18n';

export const AtsEngineYellowSection: React.FC = () => {
    const [selected, setSelected] = useState(0);
    const { lang } = useLanguage();
    const navigate = useNavigate();

    const features = lang === 'tr'
        ? [
              {
                  icon: ScanSearch,
                  title: 'Anlık PDF Tarama',
                  desc: "PDF dosyanı tarayıcıda pdf.js ile saniyeler içinde okur; hiçbir belge dış sunucuya gönderilmez.",
                  badge: '0 KB Sunucu Trafiği',
                  score: 'PDF Ready',
                  caption: 'Bot metni tarayıcıda tarıyor...',
              },
              {
                  icon: Gauge,
                  title: '5 Eksenli ATS Puanı',
                  desc: 'Anahtar kelimeler, temel bölümler, içerik uzunluğu, iletişim bilgisi ve profil linklerini 100 üzerinden ölçer.',
                  badge: '88 / 100 Örnek Skor',
                  score: '88 / 100',
                  caption: 'Anahtar Kelime · Bölüm · İletişim',
              },
              {
                  icon: SplitSquareVertical,
                  title: 'Bölüm Ayrıştırıcı',
                  desc: 'Deneyim, Eğitim, Beceriler, Projeler ve Özet başlıklarını otomatik olarak ayırıp düzenli listeler.',
                  badge: 'TR & EN Başlıklar',
                  score: '6 Bölüm',
                  caption: 'EXPERIENCE · SKILLS · PROJECTS',
              },
              {
                  icon: Lightbulb,
                  title: 'Aksiyon İpuçları',
                  desc: 'Eksik LinkedIn/GitHub linki, kısa içerik veya eksik başlıklar için doğrudan uygulanabilir maddeler üretir.',
                  badge: 'Net Öneriler',
                  score: '+14 Puan',
                  caption: 'Eksik alanları anında tamamla',
              },
          ]
        : [
              {
                  icon: ScanSearch,
                  title: 'Instant PDF Scan',
                  desc: 'Reads your PDF locally in-browser with pdf.js — your resume is never uploaded to third-party servers.',
                  badge: '100% Local Processing',
                  score: 'PDF Ready',
                  caption: 'Bot scanning text locally...',
              },
              {
                  icon: Gauge,
                  title: '5-Axis ATS Score',
                  desc: 'Scores keywords, core sections, length, contact details, and portfolio links out of 100.',
                  badge: '88 / 100 Sample Score',
                  score: '88 / 100',
                  caption: 'Keywords · Sections · Contact',
              },
              {
                  icon: SplitSquareVertical,
                  title: 'Section Parser',
                  desc: 'Automatically separates Experience, Education, Skills, Projects, and Summary into clean tabs.',
                  badge: 'TR & EN Headers',
                  score: '6 Sections',
                  caption: 'EXPERIENCE · SKILLS · PROJECTS',
              },
              {
                  icon: Lightbulb,
                  title: 'Actionable Tips',
                  desc: 'Highlights missing links, short descriptions, or unclear headings with direct fixes.',
                  badge: 'Clear Checklist',
                  score: '+14 pts',
                  caption: 'Fix gaps before applying',
              },
          ];

    const current = features[selected];

    return (
        <section id="ats" className="py-10 sm:py-16 px-4 sm:px-8 bg-white">
            {/* Iconic Warm Yellow Block (LottieFiles Section 9) */}
            <div className="mx-auto max-w-[1240px] rounded-[32px] bg-[#f4b400] text-[#09090b] p-6 sm:p-12 lg:p-14">
                <div className="text-center max-w-[660px] mx-auto">
                    <h2
                        className="font-display font-bold tracking-[-0.04em] leading-[1.05] text-[#09090b]"
                        style={{ fontSize: 'clamp(32px, 4.6vw, 56px)' }}
                    >
                        {lang === 'tr'
                            ? 'Tarayıcı içi akıllı ATS motoruyla öne çık'
                            : 'Stand out with our local in-browser ATS engine'}
                    </h2>
                    <p className="mt-4 text-[15.5px] sm:text-[16.5px] text-[#09090b]/80 leading-relaxed">
                        {lang === 'tr'
                            ? 'Yapay zekâ kotası ya da gizlilik endişesi yok. CV PDF’ini bırak, kural tabanlı ATS puanını ve eksik başlıklarını saniyeler içinde gör.'
                            : 'No quotas, no external data sharing. Drop your resume PDF and get an instant rule-based ATS score and checklist.'}
                    </p>
                    <button
                        type="button"
                        onClick={() => navigate('/register')}
                        className="mt-6 inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-[14px] font-semibold text-[#09090b] shadow-sm hover:bg-zinc-100 transition-colors cursor-pointer"
                    >
                        {lang === 'tr' ? "CV'ni Ücretsiz Analiz Et" : 'Audit Your CV Free'}
                    </button>
                </div>

                {/* Dark Framed 2x2 Cards + Live Animated Stage */}
                <div className="mt-10 rounded-[24px] bg-[#09090b] p-3.5 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-3.5">
                    <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {features.map((f, idx) => {
                            const Icon = f.icon;
                            const active = selected === idx;
                            return (
                                <button
                                    type="button"
                                    key={f.title}
                                    onClick={() => setSelected(idx)}
                                    className={`text-left rounded-[18px] p-5 border transition-all cursor-pointer flex flex-col justify-between min-h-[168px] ${
                                        active
                                            ? 'bg-[#1c1c21] border-[#f4b400]/70 shadow-lg'
                                            : 'bg-[#141416] border-white/8 hover:border-white/20'
                                    }`}
                                >
                                    <div
                                        className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                                            active ? 'bg-[#f4b400] text-[#09090b]' : 'bg-white/8 text-white'
                                        }`}
                                    >
                                        <Icon className="w-4.5 h-4.5" />
                                    </div>
                                    <div className="mt-4">
                                        <div className="font-display font-bold text-[16px] text-white">{f.title}</div>
                                        <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#a1a1aa]">{f.desc}</p>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Right Animated Bot ATS Preview */}
                    <div className="lg:col-span-6 rounded-[18px] bg-gradient-to-br from-[#172554] via-[#1e1b4b] to-[#4c1d95] p-6 sm:p-8 flex flex-col justify-between min-h-[340px] relative overflow-hidden">
                        <div className="flex items-center justify-between relative z-10">
                            <span className="rounded-full bg-white/15 backdrop-blur-sm px-3 py-1 text-[11.5px] font-bold text-white">
                                {current.badge}
                            </span>
                            <span className="font-display font-bold text-[20px] text-[#00ddb3]">{current.score}</span>
                        </div>

                        <div className="my-4 flex flex-col items-center justify-center relative z-10">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={selected}
                                    initial={{ opacity: 0, scale: 0.92, y: 10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.92, y: -10 }}
                                    transition={{ duration: 0.28 }}
                                    className="flex flex-col items-center"
                                >
                                    <BotMascot
                                        size={146}
                                        mood={selected === 0 ? 'scan' : selected === 1 ? 'celebrate' : 'wave'}
                                    />
                                    <div className="mt-3 rounded-xl bg-black/35 border border-white/15 px-4 py-2 text-[13px] font-semibold text-white">
                                        {current.caption}
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Interactive score preview bar */}
                        <div className="relative z-10 rounded-xl bg-black/30 border border-white/10 p-3 flex items-center justify-between text-[12px] text-white/80">
                            <span>{lang === 'tr' ? 'Gizlilik: %100 Tarayıcı İçi' : 'Privacy: 100% In-Browser'}</span>
                            <span className="text-[#00ddb3] font-bold">pdfjs-dist</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
