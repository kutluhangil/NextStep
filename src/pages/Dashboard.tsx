import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Plus,
    FileText,
    ArrowUpRight,
    Calendar,
    BellRing,
    Briefcase,
    Sparkles,
    CheckCircle2,
    Clock,
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useDark } from '../hooks/useDark';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../lib/i18n';
import { WalkingMascotStage, MintMascot, StarNekoMascot } from '../components/mascots';

const STATUS_BADGE: Record<string, string> = {
    'Süreçte': 'bg-sky-500/12 text-sky-600 dark:text-sky-300 border-sky-500/20',
    'Görüşme Bekleniyor': 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/20',
    'Teknik Mülakat': 'bg-violet-500/12 text-violet-700 dark:text-violet-300 border-violet-500/20',
    'İK Mülakatı': 'bg-fuchsia-500/12 text-fuchsia-700 dark:text-fuchsia-300 border-fuchsia-500/20',
    'Vaka / Ödev': 'bg-orange-500/12 text-orange-700 dark:text-orange-300 border-orange-500/20',
    'Teklif Alındı': 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    'Olumlu': 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    'Reddedildi': 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/20',
    'İptal': 'bg-zinc-500/12 text-zinc-600 dark:text-zinc-400 border-zinc-500/20',
    'Yanıt Yok': 'bg-zinc-500/10 text-zinc-500 dark:text-zinc-400 border-zinc-500/20',
};

const Dashboard = () => {
    const { t, lang } = useLanguage();
    useDocumentTitle(lang === 'tr' ? 'Genel Bakış' : 'Dashboard');

    const user = useAppStore(state => state.user);
    const applications = useAppStore(state => state.applications);
    const cvAnalysis = useAppStore(state => state.cvAnalysis);
    const navigate = useNavigate();
    const isDark = useDark();

    const total = applications.length;
    const activeProcess = applications.filter(a =>
        ['Süreçte', 'Görüşme Bekleniyor', 'Teknik Mülakat', 'İK Mülakatı', 'Vaka / Ödev'].includes(a.status)
    ).length;
    const offers = applications.filter(a => a.status === 'Teklif Alındı' || a.status === 'Olumlu').length;

    const thisMonthApps = useMemo(() => {
        const now = new Date();
        return applications.filter(a => {
            const d = new Date(a.date);
            return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
        }).length;
    }, [applications]);

    const upcomingItems = useMemo(() => {
        const today = new Date().toISOString().split('T')[0];
        return applications
            .filter(a => (a.interviewDate && a.interviewDate >= today) || (a.followUpDate && a.followUpDate >= today))
            .sort((a, b) => {
                const da = a.interviewDate || a.followUpDate || '9999-12-31';
                const db = b.interviewDate || b.followUpDate || '9999-12-31';
                return da.localeCompare(db);
            })
            .slice(0, 4);
    }, [applications]);

    const dueFollowUps = useMemo(() => {
        const today = new Date().toISOString().split('T')[0];
        return applications.filter(a => a.followUpDate && a.followUpDate <= today);
    }, [applications]);

    const firstName = user?.name?.split(' ')[0] || (lang === 'tr' ? 'Kullanıcı' : 'User');
    const dateLocale = t('locale');

    const stats = [
        {
            label: t('dashboard.total'),
            value: total,
            accent: '#009f93',
            icon: Briefcase,
        },
        {
            label: t('dashboard.thisMonth'),
            value: thisMonthApps,
            accent: '#2d7ff9',
            icon: Clock,
        },
        {
            label: lang === 'tr' ? 'Aktif Süreç' : 'Active Pipeline',
            value: activeProcess,
            accent: '#f4b400',
            icon: Sparkles,
        },
        {
            label: t('dashboard.positive'),
            value: offers,
            accent: '#10b981',
            icon: CheckCircle2,
        },
    ];

    const cardSurface = isDark
        ? 'bg-[#141416] border-[#27272a] text-white'
        : 'bg-white border-[#e4e4e7] text-[#09090b]';
    const muted = isDark ? 'text-zinc-400' : 'text-zinc-500';

    return (
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 pt-7 pb-10 space-y-6">
            {/* ── 1. Header + Quick Actions ─────────────────────────── */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${muted}`}>
                        {new Date().toLocaleDateString(dateLocale, {
                            weekday: 'long',
                            day: 'numeric',
                            month: 'long',
                        })}
                    </p>
                    <h1 className="mt-1 font-display font-bold text-[30px] sm:text-[38px] tracking-[-0.035em] leading-tight">
                        {t('dashboard.hello')}, <span className="text-[#009f93]">{firstName}</span>
                    </h1>
                    <p className={`mt-1 text-[14.5px] ${muted}`}>
                        {total === 0
                            ? t('dashboard.noApps')
                            : `${total} ${t('dashboard.appsTracked')} · ${activeProcess} ${t('dashboard.activeProcess')}`}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                    <button
                        type="button"
                        onClick={() => navigate('/cv')}
                        className="ns-btn-outline inline-flex items-center gap-2 px-4 py-2.5 text-[13.5px] cursor-pointer"
                    >
                        <FileText className="w-4 h-4 text-[#009f93]" />
                        <span>
                            {cvAnalysis
                                ? `ATS ${cvAnalysis.atsScore}/100`
                                : lang === 'tr'
                                  ? 'CV ATS Analizi'
                                  : 'CV ATS Audit'}
                        </span>
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate('/add')}
                        className="ns-btn-teal inline-flex items-center gap-2 px-4 py-2.5 text-[13.5px] cursor-pointer"
                    >
                        <Plus className="w-4 h-4" />
                        <span>{lang === 'tr' ? 'Başvuru Ekle' : 'Add Application'}</span>
                    </button>
                </div>
            </div>

            {/* ── 2. Living Walking Mascot Playground (NextStep Crew) ─ */}
            <WalkingMascotStage height={128} />

            {/* ── 3. KPI Cards (LottieFiles / Family.co Crisp Bento) ── */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
                {stats.map((s, idx) => {
                    const Icon = s.icon;
                    return (
                        <motion.div
                            key={s.label}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05, duration: 0.35 }}
                            className={`rounded-[22px] border p-5 transition-all hover:-translate-y-0.5 ${cardSurface}`}
                        >
                            <div className="flex items-center justify-between mb-4">
                                <span className={`text-[12.5px] font-semibold ${muted}`}>{s.label}</span>
                                <span
                                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                                    style={{ backgroundColor: `${s.accent}18`, color: s.accent }}
                                >
                                    <Icon className="w-4 h-4" />
                                </span>
                            </div>
                            <div className="font-display font-bold text-[36px] tracking-tight leading-none">
                                {s.value}
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* ── 4. Actionable Alerts (Due Follow-ups & Upcoming) ──── */}
            {(dueFollowUps.length > 0 || upcomingItems.length > 0) && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {dueFollowUps.length > 0 && (
                        <div
                            className={`rounded-[22px] border p-5 ${
                                isDark
                                    ? 'bg-amber-500/8 border-amber-500/25'
                                    : 'bg-[#FFFBEB] border-amber-200/80'
                            }`}
                        >
                            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
                                <BellRing className="w-4 h-4" />
                                {lang === 'tr'
                                    ? `Takip Zamanı Gelenler (${dueFollowUps.length})`
                                    : `Follow-ups Due (${dueFollowUps.length})`}
                            </div>
                            <div className="space-y-2">
                                {dueFollowUps.slice(0, 3).map(app => (
                                    <button
                                        type="button"
                                        key={app.id}
                                        onClick={() => navigate(`/edit/${app.id}`)}
                                        className={`w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left border transition-colors cursor-pointer ${
                                            isDark
                                                ? 'bg-[#141416] border-white/8 hover:border-amber-400/40'
                                                : 'bg-white border-amber-200/60 hover:border-amber-400'
                                        }`}
                                    >
                                        <div className="min-w-0">
                                            <div className="text-[13.5px] font-bold truncate">{app.companyName}</div>
                                            <div className={`text-[12px] truncate ${muted}`}>{app.position}</div>
                                        </div>
                                        <span className="text-[11.5px] font-semibold text-amber-600 dark:text-amber-300 shrink-0">
                                            {app.followUpDate}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {upcomingItems.length > 0 && (
                        <div className={`rounded-[22px] border p-5 ${cardSurface}`}>
                            <div className="flex items-center gap-2 text-[#009f93] text-xs font-bold uppercase tracking-wider mb-3">
                                <Calendar className="w-4 h-4" />
                                {lang === 'tr' ? 'Yaklaşan Mülakat & Takipler' : 'Upcoming Interviews & Dates'}
                            </div>
                            <div className="space-y-2">
                                {upcomingItems.map(app => (
                                    <button
                                        type="button"
                                        key={app.id}
                                        onClick={() => navigate(`/edit/${app.id}`)}
                                        className={`w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left border transition-colors cursor-pointer ${
                                            isDark
                                                ? 'bg-[#18181b] border-white/8 hover:border-[#00c9a7]/40'
                                                : 'bg-[#fafafa] border-[#e4e4e7] hover:border-[#009f93]/50'
                                        }`}
                                    >
                                        <div className="min-w-0">
                                            <div className="text-[13.5px] font-bold truncate">{app.companyName}</div>
                                            <div className={`text-[12px] truncate ${muted}`}>{app.position}</div>
                                        </div>
                                        <span className="text-[11.5px] font-semibold text-[#009f93] shrink-0">
                                            {app.interviewDate || app.followUpDate}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* ── 5. Recent Applications Table ──────────────────────── */}
            <div className={`rounded-[24px] border overflow-hidden ${cardSurface}`}>
                <div
                    className={`px-6 py-4 flex items-center justify-between border-b ${
                        isDark ? 'border-[#27272a]' : 'border-[#f4f4f5]'
                    }`}
                >
                    <div>
                        <h2 className="font-display font-bold text-[18px]">{t('dashboard.recentLabel')}</h2>
                        <p className={`text-xs mt-0.5 ${muted}`}>
                            {lang === 'tr'
                                ? 'Düzenlemek için herhangi bir başvuruya tıkla.'
                                : 'Click any application row to edit details.'}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => navigate('/applications')}
                        className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#009f93] hover:text-[#008b80] cursor-pointer"
                    >
                        {t('dashboard.viewAll')}
                    </button>
                </div>

                {applications.length === 0 ? (
                    <div className="px-6 py-14 flex flex-col items-center text-center">
                        <div className="flex items-end gap-2 mb-3">
                            <MintMascot size={82} mood="wave" />
                            <StarNekoMascot size={92} mood="idle" />
                        </div>
                        <h3 className="font-display font-bold text-[19px]">
                            {t('dashboard.noAppsEmpty')}
                        </h3>
                        <p className={`mt-1 text-[14px] max-w-sm ${muted}`}>
                            {lang === 'tr'
                                ? 'İlk başvurunu kaydet; ekibimiz sürecini seninle takip etsin.'
                                : 'Log your first application and let the crew track your momentum.'}
                        </p>
                        <button
                            type="button"
                            onClick={() => navigate('/add')}
                            className="mt-5 ns-btn-teal inline-flex items-center gap-2 px-5 py-2.5 text-[14px] cursor-pointer"
                        >
                            <Plus className="w-4 h-4" />
                            {lang === 'tr' ? 'İlk Başvurunu Ekle' : 'Add Your First Role'}
                        </button>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr
                                    className={`border-b text-[11px] font-bold uppercase tracking-wider ${
                                        isDark
                                            ? 'border-[#27272a] bg-white/[0.02] text-zinc-400'
                                            : 'border-[#f4f4f5] bg-[#fafafa] text-zinc-500'
                                    }`}
                                >
                                    <th className="py-3.5 pl-6 pr-4">{t('col.company')}</th>
                                    <th className="py-3.5 px-4">{t('col.status')}</th>
                                    <th className="py-3.5 px-4">{t('col.date')}</th>
                                    <th className="py-3.5 px-4 hidden md:table-cell">{t('col.platform')}</th>
                                    <th className="py-3.5 px-4 hidden sm:table-cell">{t('col.cv')}</th>
                                    <th className="py-3.5 pl-4 pr-6 text-right">{t('col.listing')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {applications.slice(0, 6).map(app => (
                                    <tr
                                        key={app.id}
                                        onClick={() => navigate(`/edit/${app.id}`)}
                                        className={`border-b last:border-b-0 cursor-pointer transition-colors ${
                                            isDark
                                                ? 'border-[#27272a] hover:bg-white/[0.03]'
                                                : 'border-[#f4f4f5] hover:bg-[#fafafa]'
                                        }`}
                                    >
                                        <td className="py-4 pl-6 pr-4">
                                            <div className="font-semibold text-[14px]">{app.companyName}</div>
                                            <div className={`text-[12.5px] ${muted}`}>{app.position}</div>
                                        </td>
                                        <td className="py-4 px-4">
                                            <span
                                                className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11.5px] font-semibold ${
                                                    STATUS_BADGE[app.status] ?? 'bg-zinc-500/10 text-zinc-500 border-zinc-500/20'
                                                }`}
                                            >
                                                {app.status}
                                            </span>
                                        </td>
                                        <td className={`py-4 px-4 text-[13px] ${muted}`}>
                                            {new Date(app.date).toLocaleDateString(dateLocale)}
                                        </td>
                                        <td className={`py-4 px-4 text-[13px] hidden md:table-cell ${muted}`}>
                                            {app.platform || '—'}
                                        </td>
                                        <td className={`py-4 px-4 text-[13px] hidden sm:table-cell ${muted}`}>
                                            {app.cvVersion || '—'}
                                        </td>
                                        <td className="py-4 pl-4 pr-6 text-right">
                                            {app.jobLink ? (
                                                <a
                                                    href={app.jobLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    onClick={e => e.stopPropagation()}
                                                    className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#009f93] hover:underline"
                                                >
                                                    {lang === 'tr' ? 'Aç' : 'Open'}
                                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                                </a>
                                            ) : (
                                                <span className={`text-xs ${muted}`}>—</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
