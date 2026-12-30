import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, FileText, ArrowUpRight, Calendar, CalendarPlus, BellRing, Check } from 'lucide-react';
import { localDay } from '../lib/dates';
import { FOLLOW_UP_DAYS, addDays, followUpOn, isFollowUpDue, looksUnanswered, nextDate } from '../lib/followUp';
import { googleCalendarUrl } from '../lib/calendar';
import { useAppStore } from '../store/useAppStore';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../lib/i18n';
import { STATUS_BADGE, statusLabel } from '../lib/applicationStatus';
import { UnansweredCard } from '../components/dashboard/UnansweredCard';
import { KpiCard } from '../components/common/KpiCard';

const Dashboard = () => {
    const { t, lang } = useLanguage();
    useDocumentTitle(lang === 'tr' ? 'Genel Bakış' : 'Dashboard');

    const user = useAppStore(state => state.user);
    const applications = useAppStore(state => state.applications);
    const cvAnalysis = useAppStore(state => state.cvAnalysis);
    const updateApplicationAsync = useAppStore(state => state.updateApplicationAsync);
    const navigate = useNavigate();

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

    const today = localDay();
    const upcomingItems = useMemo(() => applications
        .map(app => ({ app, day: nextDate(app, today) }))
        .filter(item => item.day)
        .sort((a, b) => a.day.localeCompare(b.day))
        .slice(0, 4), [applications, today]);
    const dueFollowUps = useMemo(() => applications.filter(a => isFollowUpDue(a, today)), [applications, today]);
    const unanswered = useMemo(() => applications.filter(a => looksUnanswered(a, today)), [applications, today]);

    const firstName = user?.name?.split(' ')[0] || (lang === 'tr' ? 'Kullanıcı' : 'User');
    const dateLocale = t('locale');
    const shortDate = (value?: string) => value ? new Date(value).toLocaleDateString(dateLocale, { day: 'numeric', month: 'short' }) : '';

    const stats = [
        {
            label: t('dashboard.total'),
            value: total,
        },
        {
            label: t('dashboard.thisMonth'),
            value: thisMonthApps,
        },
        {
            label: lang === 'tr' ? 'Aktif Süreç' : 'Active Pipeline',
            value: activeProcess,
        },
        {
            label: t('dashboard.positive'),
            value: offers,
        },
    ];

    const cardSurface = 'bg-ns-surface border-transparent text-ns-ink';
    const muted = 'text-ns-muted';

    return (
        <div className="mx-auto max-w-[1440px] lg:px-8 px-4 sm:px-6 pt-7 pb-10 space-y-6">
            {/* ── 1. Header + Quick Actions ─────────────────────────── */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <p className={`text-[15px] ${muted}`}>
                        {new Date().toLocaleDateString(dateLocale, {
                            weekday: 'long',
                            day: 'numeric',
                            month: 'long',
                        })}
                    </p>
                    <h1 className="mt-1 ns-page-title">
                        {t('dashboard.hello')}, <span className="text-ns-ink">{firstName}</span>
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
                        <FileText className="w-4 h-4 text-ns-ink" />
                        <span>
                            {cvAnalysis
                                ? `ATS ${cvAnalysis.atsScore}/100`
                                : lang === 'tr'
                                  ? 'CV ATS Analizi'
                                  : 'CV ATS Audit'}
                        </span>
                    </button>
                </div>
            </div>

            {/* ── 3. KPI Cards ── */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
                {stats.map(s => <KpiCard key={s.label} {...s} />)}
            </div>

            {/* ── 4. Actionable Alerts (Due Follow-ups & Upcoming) ──── */}
            {(dueFollowUps.length > 0 || upcomingItems.length > 0) && (
                <div className={`grid grid-cols-1 gap-4 ${dueFollowUps.length > 0 && upcomingItems.length > 0 ? 'lg:grid-cols-2' : ''}`}>
                    {dueFollowUps.length > 0 && (
                        <div
                            className={`rounded-2xl border p-5 bg-ns-bg border-ns-border`}
                        >
                            <div className="flex items-center gap-2 text-[20px] font-medium tracking-[-0.015em] mb-4">
                                <BellRing className="w-4 h-4" />
                                {lang === 'tr'
                                    ? `Takip Zamanı Gelenler (${dueFollowUps.length})`
                                    : `Follow-ups Due (${dueFollowUps.length})`}
                            </div>
                            <div className="space-y-2">
                                {dueFollowUps.slice(0, 3).map(app => (
                                    <div key={app.id} className="flex items-stretch gap-2">
                                        <button
                                            type="button"
                                            onClick={() => navigate(`/edit/${app.id}`)}
                                            className="min-w-0 flex-1 flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left border transition-colors cursor-pointer bg-ns-bg border-amber-200/60 hover:border-amber-400"
                                        >
                                            <div className="min-w-0">
                                                <div className="text-[13.5px] font-medium truncate">{app.companyName}</div>
                                                <div className={`text-[12px] truncate ${muted}`}>{app.position}</div>
                                            </div>
                                            <span className="text-[12.5px] font-medium shrink-0">
                                                {shortDate(followUpOn(app, today))}
                                            </span>
                                        </button>
                                        <button
                                            type="button"
                                            title={lang === 'tr' ? 'Takip ettim, bir hafta sonra hatırlat' : 'Done, remind me in a week'}
                                            aria-label={lang === 'tr' ? `${app.companyName}: takip ettim, bir hafta sonra hatırlat` : `${app.companyName}: done, remind me in a week`}
                                            onClick={() => void updateApplicationAsync(app.id, { followUpDate: addDays(today, FOLLOW_UP_DAYS) })}
                                            className="grid w-11 shrink-0 place-items-center rounded-xl border border-ns-border bg-ns-bg text-ns-ink hover:border-ns-ink transition-colors cursor-pointer"
                                        >
                                            <Check className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {upcomingItems.length > 0 && (
                        <div className={`rounded-2xl border p-5 ${cardSurface}`}>
                            <div className="flex items-center gap-2 text-[20px] font-medium tracking-[-0.015em] mb-4">
                                <Calendar className="w-5 h-5 text-ns-ink" />
                                {lang === 'tr' ? 'Yaklaşan Mülakat & Takipler' : 'Upcoming Interviews & Dates'}
                            </div>
                            <div className={`grid gap-2 ${dueFollowUps.length === 0 ? 'lg:grid-cols-2' : ''}`}>
                                {upcomingItems.map(({ app, day }) => (
                                    <div key={app.id} className="flex items-stretch gap-2">
                                        <button
                                            type="button"
                                            onClick={() => navigate(`/edit/${app.id}`)}
                                            className="min-w-0 flex-1 flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left border transition-colors cursor-pointer bg-ns-bg border-ns-border hover:border-ns-ink"
                                        >
                                            <div className="min-w-0">
                                                <div className="text-[13.5px] font-medium truncate">{app.companyName}</div>
                                                <div className={`text-[12px] truncate ${muted}`}>{app.position}</div>
                                            </div>
                                            <span className="text-[12.5px] font-medium text-ns-ink shrink-0">
                                                {shortDate(day)} {day === app.interviewDate && app.interviewTime}
                                            </span>
                                        </button>
                                        {day === app.interviewDate && (
                                            <a
                                                href={googleCalendarUrl(app, lang)}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                title={lang === 'tr' ? 'Google Takvim’e ekle' : 'Add to Google Calendar'}
                                                aria-label={lang === 'tr' ? `${app.companyName} mülakatını Google Takvim’e ekle` : `Add the ${app.companyName} interview to Google Calendar`}
                                                className="grid w-11 shrink-0 place-items-center rounded-xl border border-ns-border bg-ns-bg text-ns-ink hover:border-ns-ink transition-colors cursor-pointer"
                                            >
                                                <CalendarPlus className="w-4 h-4" />
                                            </a>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            <UnansweredCard applications={unanswered} />

            {/* ── 5. Recent Applications Table ──────────────────────── */}
            <div className={`rounded-2xl border overflow-hidden ${cardSurface}`}>
                <div
                    className={`px-6 py-4 flex items-center justify-between border-b border-ns-border`}
                >
                    <div>
                        <h2 className="font-medium text-[20px] tracking-[-0.015em]">{t('dashboard.recentLabel')}</h2>
                        <p className={`text-[13px] mt-0.5 ${muted}`}>
                            {lang === 'tr'
                                ? 'Düzenlemek için herhangi bir başvuruya tıkla.'
                                : 'Click any application row to edit details.'}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => navigate('/applications')}
                        className="inline-flex items-center gap-1 text-[13px] font-medium text-ns-ink hover:opacity-60 cursor-pointer"
                    >
                        {t('dashboard.viewAll')}
                    </button>
                </div>

                {applications.length === 0 ? (
                    <div className="px-6 py-14 flex flex-col items-center text-center">
                        <h3 className="font-medium text-[19px]">
                            {t('dashboard.noAppsEmpty')}
                        </h3>
                        <p className={`mt-1 text-[14px] max-w-sm ${muted}`}>
                            {lang === 'tr'
                                ? 'İlk başvurunu kaydet; gerisi burada birikir.'
                                : 'Log your first application and everything after that builds up here.'}
                        </p>
                        <button
                            type="button"
                            onClick={() => navigate('/add')}
                            className="mt-5 ns-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-[14px] cursor-pointer"
                        >
                            <Plus className="w-4 h-4" />
                            {lang === 'tr' ? 'İlk Başvurunu Ekle' : 'Add Your First Role'}
                        </button>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="max-sm:block w-full text-left border-collapse">
                            <thead className="max-sm:hidden">
                                <tr
                                    className={`border-b text-[13px] font-medium border-ns-border text-ns-muted`}
                                >
                                    <th className="py-3.5 pl-6 pr-4">{t('col.company')}</th>
                                    <th className="py-3.5 px-4">{t('col.status')}</th>
                                    <th className="py-3.5 px-4">{t('col.date')}</th>
                                    <th className="py-3.5 px-4 hidden md:table-cell">{t('col.platform')}</th>
                                    <th className="py-3.5 px-4 hidden sm:table-cell">{t('col.cv')}</th>
                                    <th className="py-3.5 pl-4 pr-6 text-right">{t('col.listing')}</th>
                                </tr>
                            </thead>
                            <tbody className="max-sm:block">
                                {applications.slice(0, 6).map(app => (
                                    <tr
                                        key={app.id}
                                        onClick={() => navigate(`/edit/${app.id}`)}
                                        className={`max-sm:grid max-sm:grid-cols-[1fr_auto] max-sm:items-center border-b last:border-b-0 cursor-pointer transition-colors border-ns-border hover:bg-ns-bg`}
                                    >
                                        <td className="py-4 pl-6 pr-4">
                                            <div className="font-medium text-[14px]">{app.companyName}</div>
                                            <div className={`text-[12.5px] ${muted}`}>{app.position}</div>
                                        </td>
                                        <td className="py-4 px-4 max-sm:order-3 max-sm:pt-0 max-sm:pl-6">
                                            <span
                                                className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[12.5px] font-medium ${
                                                    STATUS_BADGE[app.status] ?? 'bg-zinc-500/10 text-ns-muted border-zinc-500/20'
                                                }`}
                                            >
                                                {statusLabel(app.status, lang)}
                                            </span>
                                        </td>
                                        <td className={`py-4 px-4 text-[13px] max-sm:order-4 max-sm:pt-0 max-sm:pr-6 max-sm:text-right ${muted}`}>
                                            {new Date(app.date).toLocaleDateString(dateLocale)}
                                        </td>
                                        <td className={`py-4 px-4 text-[13px] hidden md:table-cell ${muted}`}>
                                            {app.platform || '—'}
                                        </td>
                                        <td className={`py-4 px-4 text-[13px] hidden sm:table-cell ${muted}`}>
                                            {app.cvVersion || '—'}
                                        </td>
                                        <td className="max-sm:order-2 py-4 pl-4 pr-6 text-right">
                                            {app.jobLink ? (
                                                <a
                                                    href={app.jobLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    onClick={e => e.stopPropagation()}
                                                    className="inline-flex items-center gap-1 text-[12.5px] font-medium text-ns-ink hover:underline"
                                                >
                                                    {lang === 'tr' ? 'Aç' : 'Open'}
                                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                                </a>
                                            ) : (
                                                <span className={`text-[13px] max-sm:hidden ${muted}`}>—</span>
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
