import React from 'react';
import { ShieldCheck, Zap, FileDown, Layers } from 'lucide-react';
import { useLanguage } from '../../lib/i18n';

export const MetricsDarkSection: React.FC = () => {
    const { lang } = useLanguage();

    return (
        <section className="py-10 sm:py-16 px-4 sm:px-8 bg-white">
            <div className="mx-auto max-w-[1240px] rounded-[32px] bg-[#09090b] text-white p-7 sm:p-12 lg:p-14 border border-white/10">
                <div className="text-center max-w-[700px] mx-auto">
                    <p className="text-[13px] font-semibold text-[#a1a1aa] mb-3">
                        {lang === 'tr' ? 'Hızlı, şeffaf ve tamamen kontrolünde' : 'Fast, private, and built for real searches'}
                    </p>
                    <h2
                        className="font-display font-bold tracking-[-0.04em] leading-[1.06]"
                        style={{ fontSize: 'clamp(32px, 4.6vw, 56px)' }}
                    >
                        {lang === 'tr'
                            ? 'NextStep, modern iş arama standardı'
                            : 'NextStep, the calm standard for job tracking'}
                    </h2>
                    <div className="mt-5 flex items-center justify-center gap-4 text-zinc-400">
                        <Layers className="w-5 h-5" />
                        <Zap className="w-5 h-5 text-[#00ddb3]" />
                        <ShieldCheck className="w-5 h-5" />
                        <FileDown className="w-5 h-5" />
                    </div>
                </div>

                {/* Dark Bento Metrics Grid (LottieFiles Section 7) */}
                <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-4">
                    {/* Stat 1 */}
                    <div className="md:col-span-3 rounded-2xl bg-[#141416] border border-white/8 p-6 flex flex-col justify-between min-h-[170px]">
                        <div className="font-display font-bold text-[44px] leading-none text-white">10</div>
                        <div className="text-[13.5px] text-[#a1a1aa]">
                            {lang === 'tr' ? 'hazır başvuru aşaması' : 'built-in pipeline stages'}
                        </div>
                    </div>

                    {/* ATS Breakdown Bars */}
                    <div className="md:col-span-4 rounded-2xl bg-[#141416] border border-white/8 p-6 space-y-4">
                        {[
                            { label: lang === 'tr' ? 'Anahtar Kelimeler' : 'Keywords', val: '30 pt', w: '92%', color: 'bg-[#00c950]' },
                            { label: lang === 'tr' ? 'Temel Bölümler' : 'Core Sections', val: '25 pt', w: '82%', color: 'bg-[#ff6900]' },
                            { label: lang === 'tr' ? 'İletişim & Linkler' : 'Contact & Links', val: '25 pt', w: '78%', color: 'bg-[#00cba9]' },
                        ].map(bar => (
                            <div key={bar.label}>
                                <div className="flex justify-between text-[13px] font-semibold mb-1.5">
                                    <span className="text-white">{bar.label}</span>
                                    <span className="text-zinc-400">{bar.val}</span>
                                </div>
                                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                                    <div className={`h-full rounded-full ${bar.color}`} style={{ width: bar.w }} />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Stat 2 */}
                    <div className="md:col-span-3 rounded-2xl bg-[#141416] border border-white/8 p-6 flex flex-col justify-between min-h-[170px]">
                        <div className="font-display font-bold text-[44px] leading-none text-white">100%</div>
                        <div className="text-[13.5px] text-[#a1a1aa]">
                            {lang === 'tr' ? 'tarayıcıda çalışan gizli PDF ATS' : 'in-browser private PDF ATS'}
                        </div>
                    </div>

                    {/* Stat 3 */}
                    <div className="md:col-span-2 rounded-2xl bg-[#141416] border border-white/8 p-6 flex flex-col justify-between min-h-[170px]">
                        <div className="font-display font-bold text-[44px] leading-none text-[#00ddb3]">3x</div>
                        <div className="text-[13.5px] text-[#a1a1aa]">
                            {lang === 'tr' ? 'Excel, PDF ve JSON çıktı' : 'XLSX, PDF & JSON export'}
                        </div>
                    </div>

                    {/* Bottom Left: Clean JSON Export Preview */}
                    <div className="md:col-span-5 rounded-2xl bg-[#141416] border border-white/8 p-6">
                        <div className="font-display font-bold text-[19px] text-white">
                            {lang === 'tr' ? 'Taşınabilir veri yapısı' : 'Portable data schema'}
                        </div>
                        <p className="text-[13px] text-[#a1a1aa] mt-1">
                            {lang === 'tr' ? 'İstediğin an JSON yedeğini indir veya geri yükle.' : 'Export or restore your full JSON backup anytime.'}
                        </p>
                        <pre className="mt-4 rounded-xl bg-[#0d0d10] border border-white/8 p-3.5 text-[11.5px] leading-relaxed font-mono text-zinc-300 overflow-x-auto">
{`{
  "companyName": "Linear",
  "position": "Product Engineer",
  "status": "Teknik Mülakat",
  "workType": "Uzaktan",
  "followUpDate": "2026-12-30"
}`}
                        </pre>
                    </div>

                    {/* Bottom Right: Interactive Highlight Card */}
                    <div className="md:col-span-7 rounded-2xl bg-[#141416] border border-white/8 p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div>
                            <div className="font-display font-bold text-[22px] text-white">
                                {lang === 'tr' ? 'Etkileşimli ve canlı deneyim' : 'Interactive & joyful by design'}
                            </div>
                            <p className="mt-2 text-[14px] text-[#a1a1aa] max-w-[340px] leading-relaxed">
                                {lang === 'tr'
                                    ? 'İş arama süreci stresli olmak zorunda değil. Giriş yaptığında yürüyen NextStep ekibi ve temiz grafikler seni motive eder.'
                                    : 'Job hunting does not have to feel robotic. Inside your workspace, animated walking mascots and crisp insights keep momentum high.'}
                            </p>
                        </div>
                        <div className="shrink-0 w-36 h-36 rounded-2xl bg-gradient-to-br from-[#009f93]/25 via-[#2d7ff9]/20 to-[#9b6bff]/25 border border-white/10 flex flex-col items-center justify-center">
                            <span className="font-display font-bold text-[38px] text-[#00ddb3] leading-none">TR/EN</span>
                            <span className="text-[11px] font-semibold text-zinc-300 mt-1.5">
                                {lang === 'tr' ? 'Çift Dilli & Tema' : 'Bilingual & Themes'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
