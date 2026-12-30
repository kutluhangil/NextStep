import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { LayoutList, Columns3, BellRing, CheckCircle2, Calendar, Building2 } from 'lucide-react';
import { useLanguage } from '../../lib/i18n';

type TabKey = 'tracker' | 'kanban' | 'reminders';

export const WorkflowShowcaseDarkSection: React.FC = () => {
    const [tab, setTab] = useState<TabKey>('tracker');
    const [demoStage, setDemoStage] = useState<Record<string, number>>({
        a: 1,
        b: 2,
        c: 0,
    });
    const { lang } = useLanguage();
    const navigate = useNavigate();

    const tabs: { id: TabKey; icon: typeof LayoutList; label: { tr: string; en: string } }[] = [
        { id: 'tracker', icon: LayoutList, label: { tr: 'Başvuru Takibi', en: 'Application Tracker' } },
        { id: 'kanban', icon: Columns3, label: { tr: 'Kanban Panosu', en: 'Kanban Board' } },
        { id: 'reminders', icon: BellRing, label: { tr: 'Takip Hatırlatıcı', en: 'Follow-up Alerts' } },
    ];

    const copy: Record<TabKey, { title: { tr: string; en: string }; desc: { tr: string; en: string } }> = {
        tracker: {
            title: { tr: 'Akıllı Başvuru Listesi', en: 'Smart Application List' },
            desc: {
                tr: 'Şirket, pozisyon, maaş aralığı, çalışma tipi, İK uzmanı ve CV sürümünü tek satırda görüntüle. Arama ve etiketlerle saniyeler içinde filtrele.',
                en: 'See company, role, salary band, work type, recruiter, and CV version in one crisp view. Filter instantly by tag or status.',
            },
        },
        kanban: {
            title: { tr: 'Etkileşimli Kanban Akışı', en: 'Interactive Kanban Flow' },
            desc: {
                tr: 'Her başvurunun hangi turda olduğunu sütunlar halinde takip et. Önizlemedeki kartlara tıklayarak aşamalarını hemen ilerlet.',
                en: 'Track every opportunity across stages at a glance. Click any card in the live preview to advance its stage.',
            },
        },
        reminders: {
            title: { tr: 'Zamanında Takip Bildirimleri', en: 'Timely Follow-up Alerts' },
            desc: {
                tr: 'Takip tarihi gelen başvurular için tarayıcı bildirimi al; İK yanıtlarını ve yaklaşan mülakatları asla unutma.',
                en: 'Get browser alerts when a follow-up date arrives so no recruiter thread or upcoming interview slips through.',
            },
        },
    };

    const kanbanCols = lang === 'tr' ? ['Başvuruldu', 'Mülakat', 'Teklif'] : ['Applied', 'Interview', 'Offer'];
    const kanbanCards = [
        { id: 'a', company: 'Figma', role: 'Frontend Engineer', tag: 'Remote' },
        { id: 'b', company: 'Linear', role: 'Product Designer', tag: 'EU' },
        { id: 'c', company: 'Stripe', role: 'Full-Stack Dev', tag: 'Hybrid' },
    ];

    const advanceCard = (id: string) => {
        setDemoStage(prev => ({ ...prev, [id]: ((prev[id] ?? 0) + 1) % 3 }));
    };

    return (
        <section id="workflow" className="py-10 sm:py-16 px-4 sm:px-8 bg-white">
            <div className="mx-auto max-w-[1240px] rounded-[32px] bg-[#09090b] text-white p-7 sm:p-12 lg:p-14 border border-white/10 overflow-hidden">
                {/* Header row (LottieFiles Section 4) */}
                <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6 items-end">
                    <h2
                        className="font-display font-bold tracking-[-0.04em] leading-[1.03]"
                        style={{ fontSize: 'clamp(34px, 4.8vw, 60px)' }}
                    >
                        {lang === 'tr' ? (
                            <>
                                Başvuru yönetimin,
                                <br />
                                sadeleştirildi
                            </>
                        ) : (
                            <>
                                Your job search,
                                <br />
                                simplified
                            </>
                        )}
                    </h2>
                    <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#a1a1aa]">
                        {lang === 'tr'
                            ? 'Karmaşık elektronik tablolarla saatler kaybetme. NextStep ile başvurularını kaydet, Kanban görünümüne geç ve her mülakata hazır gir.'
                            : 'Stop wrestling with fragile spreadsheets. Log roles in seconds, switch to Kanban, and walk into every interview prepared.'}
                    </p>
                </div>

                {/* Centered Tab Switcher Pill */}
                <div className="mt-10 flex justify-center">
                    <div className="inline-flex flex-wrap justify-center gap-1 rounded-2xl border border-white/10 bg-[#141416] p-1.5">
                        {tabs.map(item => {
                            const Icon = item.icon;
                            const active = tab === item.id;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setTab(item.id)}
                                    className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                                        active ? 'text-white' : 'text-[#a1a1aa] hover:text-white'
                                    }`}
                                >
                                    {active && (
                                        <motion.span
                                            layoutId="landing-dark-tab"
                                            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                                            className="absolute inset-0 rounded-xl bg-[#27272a] border border-white/10"
                                        />
                                    )}
                                    <Icon className="w-4 h-4 relative z-10 text-[#00ddb3]" />
                                    <span className="relative z-10">{item.label[lang]}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Split Showcase Panel */}
                <div className="mt-8 rounded-[24px] bg-[#141416] border border-white/10 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-8 items-center">
                    <div>
                        <h3 className="font-display font-bold text-[26px] sm:text-[30px] tracking-tight text-white">
                            {copy[tab].title[lang]}
                        </h3>
                        <p className="mt-3 text-[15px] leading-relaxed text-[#a1a1aa]">
                            {copy[tab].desc[lang]}
                        </p>
                        <button
                            type="button"
                            onClick={() => navigate('/register')}
                            className="mt-6 inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-[14px] font-semibold text-[#09090b] hover:bg-zinc-200 transition-colors cursor-pointer"
                        >
                            {lang === 'tr' ? 'Hemen kullanmaya başla' : 'Start tracking free'}
                        </button>
                    </div>

                    {/* Live Interactive Dark Window Mock */}
                    <div className="rounded-2xl border border-white/10 bg-[#0d0d10] overflow-hidden shadow-2xl">
                        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#18181b]">
                            <div className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                            </div>
                            <span className="text-[11px] font-mono text-zinc-400">nextstep.kutluhangil.dev</span>
                            <span className="text-[11px] font-semibold text-[#00ddb3]">Live UI</span>
                        </div>

                        <div className="p-5 min-h-[260px]">
                            <AnimatePresence mode="wait">
                                {tab === 'tracker' && (
                                    <motion.div
                                        key="tracker"
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -8 }}
                                        className="space-y-2.5"
                                    >
                                        {[
                                            { co: 'Figma', role: 'Senior Frontend', st: lang === 'tr' ? 'Teknik Mülakat' : 'Tech Round', c: 'text-violet-300 bg-violet-500/15 border-violet-500/25', sal: '$145k' },
                                            { co: 'Vercel', role: 'Design Engineer', st: lang === 'tr' ? 'Teklif Alındı' : 'Offer Received', c: 'text-emerald-300 bg-emerald-500/15 border-emerald-500/25', sal: '$160k' },
                                            { co: 'Linear', role: 'Product Engineer', st: lang === 'tr' ? 'İK Mülakatı' : 'HR Interview', c: 'text-amber-300 bg-amber-500/15 border-amber-500/25', sal: '€98k' },
                                            { co: 'Raycast', role: 'TypeScript Dev', st: lang === 'tr' ? 'Süreçte' : 'In Progress', c: 'text-sky-300 bg-sky-500/15 border-sky-500/25', sal: '£95k' },
                                        ].map(row => (
                                            <div
                                                key={row.co}
                                                className="flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-[#16161a] px-4 py-3 hover:border-white/20 transition-colors"
                                            >
                                                <div className="flex items-center gap-3 min-w-0">
                                                    <div className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center shrink-0">
                                                        <Building2 className="w-4 h-4 text-[#00ddb3]" />
                                                    </div>
                                                    <div className="min-w-0">
                                                        <div className="text-[14px] font-semibold text-white truncate">{row.co}</div>
                                                        <div className="text-[12px] text-zinc-400 truncate">{row.role}</div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2.5 shrink-0">
                                                    <span className="hidden sm:inline text-[12px] font-mono text-zinc-400">{row.sal}</span>
                                                    <span className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${row.c}`}>
                                                        {row.st}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </motion.div>
                                )}

                                {tab === 'kanban' && (
                                    <motion.div
                                        key="kanban"
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -8 }}
                                    >
                                        <p className="text-[11px] text-zinc-400 mb-3">
                                            {lang === 'tr' ? 'Bir karta tıkla, sonraki aşamaya taşı:' : 'Click any card to advance its stage:'}
                                        </p>
                                        <div className="grid grid-cols-3 gap-2.5">
                                            {kanbanCols.map((col, colIdx) => (
                                                <div key={col} className="rounded-xl bg-[#16161a] border border-white/8 p-2.5 min-h-[185px]">
                                                    <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-2 flex items-center justify-between">
                                                        <span>{col}</span>
                                                        <span className="text-[#00ddb3]">
                                                            {kanbanCards.filter(k => demoStage[k.id] === colIdx).length}
                                                        </span>
                                                    </div>
                                                    <div className="space-y-2">
                                                        {kanbanCards
                                                            .filter(k => demoStage[k.id] === colIdx)
                                                            .map(k => (
                                                                <motion.button
                                                                    layout
                                                                    type="button"
                                                                    key={k.id}
                                                                    onClick={() => advanceCard(k.id)}
                                                                    className="w-full text-left rounded-lg border border-white/10 bg-[#202026] p-2.5 hover:border-[#00ddb3]/60 transition-colors cursor-pointer"
                                                                >
                                                                    <div className="text-[12.5px] font-bold text-white">{k.company}</div>
                                                                    <div className="text-[11px] text-zinc-400 truncate">{k.role}</div>
                                                                    <span className="inline-block mt-1.5 rounded bg-white/8 px-1.5 py-0.5 text-[10px] text-[#00ddb3]">
                                                                        {k.tag}
                                                                    </span>
                                                                </motion.button>
                                                            ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {tab === 'reminders' && (
                                    <motion.div
                                        key="reminders"
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -8 }}
                                        className="space-y-3"
                                    >
                                        {[
                                            {
                                                title: lang === 'tr' ? 'Figma — Teknik Mülakat' : 'Figma — Technical Interview',
                                                time: lang === 'tr' ? 'Yarın, 14:00' : 'Tomorrow, 2:00 PM',
                                                badge: lang === 'tr' ? 'Yaklaşıyor' : 'Upcoming',
                                                ok: false,
                                            },
                                            {
                                                title: lang === 'tr' ? 'Linear — İK Takip E-postası' : 'Linear — HR Follow-up Email',
                                                time: lang === 'tr' ? 'Bugün kontrol et' : 'Due today',
                                                badge: lang === 'tr' ? 'Hatırlatma' : 'Reminder',
                                                ok: false,
                                            },
                                            {
                                                title: lang === 'tr' ? 'Stripe — Vaka Teslimi' : 'Stripe — Case Study Sent',
                                                time: lang === 'tr' ? 'Tamamlandı' : 'Completed',
                                                badge: lang === 'tr' ? 'Hazır' : 'Done',
                                                ok: true,
                                            },
                                        ].map(r => (
                                            <div
                                                key={r.title}
                                                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#16161a] px-4 py-3.5"
                                            >
                                                <div className="flex items-center gap-3">
                                                    {r.ok ? (
                                                        <CheckCircle2 className="w-5 h-5 text-[#00ddb3] shrink-0" />
                                                    ) : (
                                                        <Calendar className="w-5 h-5 text-amber-400 shrink-0" />
                                                    )}
                                                    <div>
                                                        <div className="text-[14px] font-semibold text-white">{r.title}</div>
                                                        <div className="text-[12px] text-zinc-400">{r.time}</div>
                                                    </div>
                                                </div>
                                                <span className="rounded-full bg-white/8 px-2.5 py-1 text-[11px] font-semibold text-[#00ddb3]">
                                                    {r.badge}
                                                </span>
                                            </div>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
