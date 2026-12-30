import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BeatsMascot, DuoMascot, StarNekoMascot, TriMascot } from '../mascots';
import { useLanguage } from '../../lib/i18n';

export const ScenariosWallSection: React.FC = () => {
    const { lang } = useLanguage();
    const navigate = useNavigate();

    const cards = lang === 'tr'
        ? [
              {
                  persona: 'Yeni Mezun',
                  role: 'İlk 40 başvuruyu düzenlemek',
                  quote: 'Hangi şirkete hangi CV sürümünü yolladığımı ve dönüş tarihlerini tek ekranda görmek tüm stresi azalttı.',
                  highlightBg: 'from-[#2D7FF9] to-[#6366F1]',
                  stat: '40+ başvuru · 6 mülakat',
                  mascot: <BeatsMascot size={92} mood="wave" />,
              },
              {
                  persona: 'Kıdemli Geliştirici',
                  role: 'Çoklu teknik tur & vaka takibi',
                  quote: 'Kanban panosu ve mülakat notlarıyla teknik mülakat, sistem tasarımı ve teklif aşamaları hiç karışmıyor.',
                  highlightBg: 'from-[#009F93] to-[#00C9A7]',
                  stat: '3 eşzamanlı teklif karşılaştırma',
                  mascot: <TriMascot size={92} mood="idle" />,
              },
              {
                  persona: 'Uzaktan İş Arayan',
                  role: 'Farklı para birimleri & saat dilimleri',
                  quote: 'TRY, USD ve EUR maaş aralıklarını ve uzaktan/hibrit etiketlerini filtrelemek saniyeler sürüyor.',
                  highlightBg: 'from-[#F97316] to-[#F4B400]',
                  stat: 'Remote · Hybrid · Global',
                  mascot: <DuoMascot size={82} mood="idle" />,
              },
              {
                  persona: 'Kariyer Değiştiren',
                  role: 'ATS skorunu adım adım yükseltmek',
                  quote: 'Tarayıcı içi ATS aracı eksik başlıkları anında gösterdi; CV puanımı 62’den 89’a çıkarıp ilk görüşmemi aldım.',
                  highlightBg: 'from-[#8B5CF6] to-[#EC4899]',
                  stat: 'ATS 62 → 89',
                  mascot: <StarNekoMascot size={96} mood="celebrate" />,
              },
          ]
        : [
              {
                  persona: 'New Graduate',
                  role: 'Organizing your first 40 applications',
                  quote: 'Knowing which CV version went to which company and when to follow up removed all the guesswork.',
                  highlightBg: 'from-[#2D7FF9] to-[#6366F1]',
                  stat: '40+ roles · 6 interviews',
                  mascot: <BeatsMascot size={92} mood="wave" />,
              },
              {
                  persona: 'Senior Engineer',
                  role: 'Multi-round technical & case loops',
                  quote: 'With Kanban stages and per-round notes, technical interviews, take-homes, and offers stay crystal clear.',
                  highlightBg: 'from-[#009F93] to-[#00C9A7]',
                  stat: '3 concurrent offers tracked',
                  mascot: <TriMascot size={92} mood="idle" />,
              },
              {
                  persona: 'Remote Seeker',
                  role: 'Multiple currencies & work styles',
                  quote: 'Filtering by remote/hybrid tags and comparing TRY, USD, and EUR ranges takes just seconds.',
                  highlightBg: 'from-[#F97316] to-[#F4B400]',
                  stat: 'Remote · Hybrid · Global',
                  mascot: <DuoMascot size={82} mood="idle" />,
              },
              {
                  persona: 'Career Switcher',
                  role: 'Raising ATS score step by step',
                  quote: 'The local ATS audit pinpointed missing sections right away—taking my CV from 62 to 89 before applying.',
                  highlightBg: 'from-[#8B5CF6] to-[#EC4899]',
                  stat: 'ATS 62 → 89',
                  mascot: <StarNekoMascot size={96} mood="celebrate" />,
              },
          ];

    return (
        <section id="scenarios" className="py-16 sm:py-24 bg-white">
            <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
                <div className="text-center max-w-[680px] mx-auto">
                    <h2
                        className="font-display font-bold tracking-[-0.04em] text-[#09090b] leading-[1.06]"
                        style={{ fontSize: 'clamp(32px, 4.6vw, 54px)' }}
                    >
                        {lang === 'tr' ? 'Her kariyer yolculuğuna uyar' : 'Built for every kind of job search'}
                    </h2>
                    <p className="mt-4 text-[16px] text-[#71717a]">
                        {lang === 'tr'
                            ? 'İster ilk işine başvuruyor ol, ister kıdemli teklifleri karşılaştırıyor — NextStep ritmine ayak uydurur.'
                            : 'Whether landing your first role or weighing senior offers, NextStep adapts to your pace.'}
                    </p>
                    <button
                        type="button"
                        onClick={() => navigate('/register')}
                        className="mt-6 ns-btn-teal px-5 py-2.5 text-[14px] cursor-pointer"
                    >
                        {lang === 'tr' ? 'Kendi Sürecini Başlat' : 'Start Your Search'}
                    </button>
                </div>

                {/* LottieFiles Section 10 inspired masonry-feel 2x2 showcase */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
                    {cards.map(c => (
                        <div
                            key={c.persona}
                            className="rounded-[26px] border border-[#e4e4e7] bg-[#fafafa] p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-[#d4d4d8] hover:shadow-md transition-all"
                        >
                            <div className={`rounded-2xl bg-gradient-to-br ${c.highlightBg} p-5 flex items-center justify-between text-white overflow-hidden`}>
                                <div>
                                    <span className="inline-block rounded-full bg-white/20 backdrop-blur-xs px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                                        {c.persona}
                                    </span>
                                    <div className="font-display font-bold text-[20px] mt-2 leading-snug">{c.role}</div>
                                    <div className="text-[12.5px] text-white/85 font-semibold mt-1">{c.stat}</div>
                                </div>
                                <div className="shrink-0 -mb-4">{c.mascot}</div>
                            </div>

                            <p className="text-[15.5px] leading-relaxed text-[#27272a] font-medium">
                                “{c.quote}”
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
