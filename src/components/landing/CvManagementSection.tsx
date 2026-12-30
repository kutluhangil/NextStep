import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Layers, CheckSquare, Link2 } from 'lucide-react';
import { useLanguage } from '../../lib/i18n';

export const CvManagementSection: React.FC = () => {
    const { lang } = useLanguage();
    const navigate = useNavigate();

    const items = lang === 'tr'
        ? [
              { icon: FileText, title: 'PDF CV Arşivi', desc: 'Yüklediğin PDF metnini tarayıcıda ayrıştırır ve saklar.' },
              { icon: Layers, title: 'Versiyon Takibi', desc: 'Hangi şirkete hangi CV sürümünü gönderdiğini kaydet.' },
              { icon: CheckSquare, title: 'Bölüm Kontrolü', desc: 'Deneyim, Eğitim, Beceriler ve İletişim başlıklarını denetler.' },
              { icon: Link2, title: 'Motivasyon & Testler', desc: 'Ön yazıları ve teknik vaka bağlantılarını başvuruya bağla.' },
          ]
        : [
              { icon: FileText, title: 'PDF CV Parsing', desc: 'Extracts text locally in your browser with pdf.js.' },
              { icon: Layers, title: 'Version Tracking', desc: 'Log exactly which CV version went to which company.' },
              { icon: CheckSquare, title: 'Section Audit', desc: 'Verifies Experience, Education, Skills, and Contact headers.' },
              { icon: Link2, title: 'Notes & Tests', desc: 'Attach cover letters and assessment links to every role.' },
          ];

    return (
        <section className="py-16 sm:py-24 bg-white">
            <div className="mx-auto max-w-[1240px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Left Text + Format List (LottieFiles Section 6) */}
                <div className="lg:col-span-5">
                    <h2
                        className="font-display font-bold tracking-[-0.04em] text-[#09090b] leading-[1.05]"
                        style={{ fontSize: 'clamp(34px, 4.4vw, 52px)' }}
                    >
                        {lang === 'tr' ? (
                            <>
                                CV & Doküman
                                <br />
                                Yönetimi
                            </>
                        ) : (
                            <>
                                CV & Document
                                <br />
                                Management
                            </>
                        )}
                    </h2>
                    <p className="mt-4 text-[16px] text-[#71717a] leading-relaxed">
                        {lang === 'tr'
                            ? 'Başvuru belgelerini klasörlerde aramayı bırak. CV sürümünü, ATS kırılımını ve vaka bağlantılarını başvurularınla eşleştir.'
                            : 'Stop hunting through folders for the right resume. Pair CV versions, ATS breakdowns, and test links directly with your applications.'}
                    </p>
                    <button
                        type="button"
                        onClick={() => navigate('/register')}
                        className="mt-6 ns-btn-teal px-5 py-2.5 text-[14px] cursor-pointer"
                    >
                        {lang === 'tr' ? 'CV Analizini Dene' : 'Try CV Audit'}
                    </button>

                    <div className="mt-8 space-y-4">
                        {items.map(it => {
                            const Icon = it.icon;
                            return (
                                <div key={it.title} className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-[#f4f4f5] flex items-center justify-center shrink-0 mt-0.5">
                                        <Icon className="w-4 h-4 text-[#09090b]" />
                                    </div>
                                    <div>
                                        <div className="font-display font-bold text-[15px] text-[#09090b]">{it.title}</div>
                                        <div className="text-[13.5px] text-[#71717a]">{it.desc}</div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Right Layered Visual Cards (LottieFiles Section 6 Signature) */}
                <div className="lg:col-span-7 relative min-h-[380px] sm:min-h-[430px] flex items-center justify-center">
                    {/* Top-right Phone/Card: ATS Live Score */}
                    <div className="relative z-20 ml-auto mr-2 sm:mr-10 -mt-12 w-[260px] sm:w-[295px] rounded-[26px] border border-[#e4e4e7] bg-gradient-to-b from-[#092320] to-[#09090b] p-5 text-white shadow-2xl ns-float-slow">
                        <div className="flex items-center justify-between text-[11px] text-emerald-300/90 font-semibold">
                            <span>ATS AUDIT</span>
                            <span>100% LOCAL</span>
                        </div>
                        <div className="mt-5 flex items-center justify-between">
                            <div>
                                <div className="font-display font-bold text-[44px] leading-none text-[#00ddb3]">92</div>
                                <div className="text-[12px] text-zinc-400 mt-1">/ 100 {lang === 'tr' ? 'ATS Uyumlu' : 'ATS Ready'}</div>
                            </div>
                            <div className="w-16 h-16 rounded-full border-4 border-[#00ddb3] flex items-center justify-center text-xs font-bold text-white">
                                A+
                            </div>
                        </div>
                        <div className="mt-5 space-y-2">
                            {[
                                { l: lang === 'tr' ? 'Anahtar Kelimeler' : 'Keywords', w: '90%' },
                                { l: lang === 'tr' ? 'Bölümler' : 'Sections', w: '100%' },
                                { l: lang === 'tr' ? 'İletişim & Linkler' : 'Contact & Links', w: '85%' },
                            ].map(b => (
                                <div key={b.l}>
                                    <div className="flex justify-between text-[11px] text-zinc-300 mb-1">
                                        <span>{b.l}</span>
                                        <span>{b.w}</span>
                                    </div>
                                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                                        <div className="h-full rounded-full bg-[#00ddb3]" style={{ width: b.w }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <span className="inline-block mt-4 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-[#09090b]">
                            PDF · ATS
                        </span>
                    </div>

                    {/* Bottom-left overlapping card: CV Version Matrix */}
                    <div className="absolute left-0 sm:left-4 bottom-8 z-30 w-[240px] sm:w-[270px] rounded-[22px] border border-[#e4e4e7] bg-white p-4 shadow-xl">
                        <div className="text-[12px] font-bold text-[#09090b] mb-2.5">
                            {lang === 'tr' ? 'CV Versiyon Performansı' : 'CV Version Performance'}
                        </div>
                        <div className="space-y-2">
                            {[
                                { v: 'Frontend_v3.pdf', rate: '42%', color: 'bg-[#009f93]' },
                                { v: 'FullStack_EN_v2.pdf', rate: '31%', color: 'bg-[#2d7ff9]' },
                                { v: 'Product_v1.pdf', rate: '18%', color: 'bg-[#f4b400]' },
                            ].map(row => (
                                <div key={row.v} className="flex items-center justify-between text-[12px]">
                                    <span className="font-medium text-[#52525b] truncate">{row.v}</span>
                                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold text-white ${row.color}`}>
                                        {row.rate}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <span className="inline-block mt-3 rounded-lg bg-[#eff6ff] text-[#1d4ed8] px-2.5 py-1 text-[11px] font-bold">
                            v3.2
                        </span>
                    </div>

                    {/* Bottom-right dark badge card */}
                    <div className="hidden sm:block absolute right-2 bottom-2 z-10 w-[200px] rounded-[20px] bg-[#06281e] border border-emerald-400/20 p-4 text-white shadow-lg">
                        <div className="text-[11px] text-emerald-300 font-semibold">
                            {lang === 'tr' ? 'Sunucuya yüklenmez' : 'Never uploaded'}
                        </div>
                        <div className="mt-1 text-[13px] font-medium text-white/90">
                            {lang === 'tr' ? 'PDF doğrudan tarayıcıda işlenir.' : 'PDF is parsed right in your browser.'}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
