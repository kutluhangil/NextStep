import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    CartesianGrid,
} from 'recharts';
import { Plus, TrendingUp, Clock, Flame } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../lib/i18n';
import { statusLabel } from '../lib/applicationStatus';
import { KpiCard } from '../components/common/KpiCard';

const PALETTE = ['var(--ns-ink)', '#0055ff', '#ff6400', '#8f8f8a', '#c3c3bd', '#7aa5ff', '#ffb27f', '#1a9c5b', '#e0506a', '#b9a37e'];

const Analytics = () => {
    const { lang } = useLanguage();
    useDocumentTitle(lang === 'tr' ? 'Analiz' : 'Analytics');
    const applications = useAppStore(s => s.applications);
    const navigate = useNavigate();

    const total = applications.length;

    const interviewStatuses = ['Görüşme Bekleniyor', 'Teknik Mülakat', 'İK Mülakatı', 'Teklif Alındı', 'Olumlu'];
    const interviewCount = applications.filter(a => interviewStatuses.includes(a.status)).length;
    const interviewRate = total > 0 ? Math.round((interviewCount / total) * 100) : 0;
    const offerCount = applications.filter(a => a.status === 'Teklif Alındı' || a.status === 'Olumlu').length;

    // Last 6 months real counts
    const monthlyData = useMemo(() => {
        const names =
            lang === 'tr'
                ? ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara']
                : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const buckets = names.map(name => ({ name, count: 0 }));
        applications.forEach(a => {
            const d = new Date(a.date);
            if (!Number.isNaN(d.getTime())) buckets[d.getMonth()].count += 1;
        });
        const cur = new Date().getMonth();
        return Array.from({ length: 6 }, (_, i) => buckets[(cur - 5 + i + 12) % 12]);
    }, [applications, lang]);

    // Status distribution
    const statusData = useMemo(() => {
        const counts: Record<string, number> = {};
        applications.forEach(a => {
            counts[a.status] = (counts[a.status] || 0) + 1;
        });
        return Object.entries(counts)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value);
    }, [applications]);

    // Platform conversion
    const platformData = useMemo(() => {
        const map: Record<string, { apps: number; positive: number }> = {};
        applications.forEach(a => {
            const p = a.platform || (lang === 'tr' ? 'Diğer' : 'Other');
            if (!map[p]) map[p] = { apps: 0, positive: 0 };
            map[p].apps += 1;
            if (interviewStatuses.includes(a.status)) map[p].positive += 1;
        });
        return Object.entries(map)
            .map(([name, v]) => ({
                name,
                apps: v.apps,
                rate: v.apps > 0 ? Math.round((v.positive / v.apps) * 100) : 0,
            }))
            .sort((a, b) => b.apps - a.apps)
            .slice(0, 6);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [applications, lang]);

    // CV version conversion
    const cvData = useMemo(() => {
        const map: Record<string, { apps: number; positive: number }> = {};
        applications.forEach(a => {
            const v = a.cvVersion || (lang === 'tr' ? 'Belirtilmedi' : 'Unspecified');
            if (!map[v]) map[v] = { apps: 0, positive: 0 };
            map[v].apps += 1;
            if (interviewStatuses.includes(a.status)) map[v].positive += 1;
        });
        return Object.entries(map)
            .map(([name, v]) => ({
                name,
                apps: v.apps,
                rate: v.apps > 0 ? Math.round((v.positive / v.apps) * 100) : 0,
            }))
            .sort((a, b) => b.rate - a.rate)
            .slice(0, 5);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [applications, lang]);

    // Real time-to-interview metric computed ONLY from real date & interviewDate pairs
    const realResponseStats = useMemo(() => {
        const diffs: { company: string; days: number }[] = [];
        applications.forEach(a => {
            if (!a.date || !a.interviewDate) return;
            const d1 = new Date(a.date).getTime();
            const d2 = new Date(a.interviewDate).getTime();
            if (Number.isNaN(d1) || Number.isNaN(d2)) return;
            const days = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
            if (days >= 0 && days <= 365) diffs.push({ company: a.companyName, days });
        });
        if (diffs.length === 0) return { avg: null as number | null, samples: [] as { company: string; days: number }[] };
        const avg = Math.round(diffs.reduce((acc, x) => acc + x.days, 0) / diffs.length);
        return { avg, samples: diffs.slice(0, 6) };
    }, [applications]);

    // Weekday activity
    const weekdayData = useMemo(() => {
        const labels = lang === 'tr' ? ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const counts = Array(7).fill(0);
        applications.forEach(a => {
            const d = new Date(a.date);
            if (Number.isNaN(d.getTime())) return;
            const idx = d.getDay() === 0 ? 6 : d.getDay() - 1;
            counts[idx] += 1;
        });
        const max = Math.max(...counts, 1);
        return labels.map((day, i) => ({ day, count: counts[i], ratio: counts[i] / max }));
    }, [applications, lang]);

    // Real Funnel
    const funnel = [
        { label: lang === 'tr' ? 'Toplam Başvuru' : 'Applied', count: total, color: 'var(--ns-ink)' },
        { label: lang === 'tr' ? 'Süreç / Değerlendirme' : 'Active / Screening', count: applications.filter(a => ['Süreçte', 'Vaka / Ödev'].includes(a.status)).length, color: '#0055ff' },
        { label: lang === 'tr' ? 'Mülakat Aşaması' : 'Interview Rounds', count: applications.filter(a => ['Görüşme Bekleniyor', 'Teknik Mülakat', 'İK Mülakatı'].includes(a.status)).length, color: '#ff6400' },
        { label: lang === 'tr' ? 'Teklif & Olumlu' : 'Offer / Positive', count: offerCount, color: '#1a9c5b' },
    ];

    const percent = (n: number) => (lang === 'tr' ? `%${n}` : `${n}%`);
    const card = 'bg-ns-surface border-transparent text-ns-ink';
    const muted = 'text-ns-muted';
    const gridStroke = 'var(--ns-surface-2)';
    const axisColor = 'var(--ns-muted)';

    return (
        <div className="mx-auto max-w-[1440px] lg:px-8 px-4 sm:px-6 pt-7 pb-10 space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div>
                        <p className={`text-[15px] ${muted}`}>
                            {lang === 'tr' ? 'İçgörüler' : 'Insights'}
                        </p>
                        <h1 className="mt-1 ns-page-title">
                            {lang === 'tr' ? 'Başvuru Analizi' : 'Application Analytics'}
                        </h1>
                        <p className={`text-[14px] ${muted}`}>
                            {lang === 'tr'
                                ? 'Tüm metrikler doğrudan gerçek başvuru kayıtlarından hesaplanır.'
                                : 'Every metric is computed directly from your real application records.'}
                        </p>
                    </div>
                </div>
            </div>

            {total === 0 ? (
                <div className={`rounded-2xl border p-12 text-center flex flex-col items-center ${card}`}>
                    <h2 className="mt-4 font-medium text-2xl">
                        {lang === 'tr' ? 'Henüz analiz edilecek veri yok' : 'No data to analyze yet'}
                    </h2>
                    <p className={`mt-2 text-sm max-w-md ${muted}`}>
                        {lang === 'tr'
                            ? 'Birkaç başvuru eklediğinde dönüşüm hunisi, platform başarısı ve gerçek mülakat yanıt süren burada otomatik görünür.'
                            : 'Once you log a few applications, your conversion funnel, platform breakdown, and real time-to-interview appear here.'}
                    </p>
                    <button
                        type="button"
                        onClick={() => navigate('/add')}
                        className="mt-6 ns-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm cursor-pointer"
                    >
                        <Plus className="w-4 h-4" />
                        {lang === 'tr' ? 'İlk Başvurunu Ekle' : 'Add Your First Application'}
                    </button>
                </div>
            ) : (
                <>
                    {/* Top KPI Row */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            {
                                label: lang === 'tr' ? 'Toplam Başvuru' : 'Total Applied',
                                value: String(total),
                            },
                            {
                                label: lang === 'tr' ? 'Mülakat Dönüşümü' : 'Interview Rate',
                                value: percent(interviewRate),
                            },
                            {
                                label: lang === 'tr' ? 'Teklif & Olumlu' : 'Offers & Positive',
                                value: String(offerCount),
                            },
                            {
                                label: lang === 'tr' ? 'Ort. Görüşme Süresi' : 'Avg. Time to Interview',
                                value:
                                    realResponseStats.avg !== null
                                        ? `${realResponseStats.avg} ${lang === 'tr' ? 'gün' : 'd'}`
                                        : '—',
                            },
                        ].map(k => <KpiCard key={k.label} {...k} />)}
                    </div>

                    {/* Charts Row 1: Monthly Trend + Status Donut */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                        <div className={`lg:col-span-7 rounded-2xl border p-6 ${card}`}>
                            <div className="flex items-center gap-2 mb-5">
                                <TrendingUp className="w-4 h-4 text-ns-ink" />
                                <h2 className="font-medium text-[20px] tracking-[-0.015em]">
                                    {lang === 'tr' ? 'Son 6 Ay Başvuru Ritmi' : 'Last 6 Months Velocity'}
                                </h2>
                            </div>
                            <div className="h-[240px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={monthlyData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                                        <XAxis dataKey="name" stroke={axisColor} fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis allowDecimals={false} stroke={axisColor} fontSize={12} tickLine={false} axisLine={false} />
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: 'var(--ns-bg)',
                                                borderColor: 'var(--ns-border)',
                                                borderRadius: 12,
                                                fontSize: 12,
                                            }}
                                        />
                                        <Bar dataKey="count" fill="var(--ns-ink)" radius={[8, 8, 0, 0]} maxBarSize={42} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className={`lg:col-span-5 rounded-2xl border p-6 ${card}`}>
                            <h2 className="font-medium text-[20px] tracking-[-0.015em] mb-4">
                                {lang === 'tr' ? 'Durum Dağılımı' : 'Status Breakdown'}
                            </h2>
                            <div className="h-[190px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={statusData}
                                            dataKey="value"
                                            nameKey="name"
                                            innerRadius={50}
                                            outerRadius={78}
                                            paddingAngle={3}
                                        >
                                            {statusData.map((_, idx) => (
                                                <Cell key={idx} fill={PALETTE[idx % PALETTE.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: 'var(--ns-bg)',
                                                borderColor: 'var(--ns-border)',
                                                borderRadius: 12,
                                                fontSize: 12,
                                            }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {statusData.map((s, idx) => (
                                    <span
                                        key={s.name}
                                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium bg-ns-bg border border-ns-border text-ns-ink`}
                                    >
                                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: PALETTE[idx % PALETTE.length] }} />
                                        {statusLabel(s.name, lang)}: {s.value}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Charts Row 2: Conversion Funnel + Real Time-to-Interview */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                        {/* Conversion Funnel */}
                        <div className={`rounded-2xl border p-6 ${card}`}>
                            <h2 className="font-medium text-[20px] tracking-[-0.015em] mb-5">
                                {lang === 'tr' ? 'Dönüşüm Hunisi' : 'Conversion Funnel'}
                            </h2>
                            <div className="space-y-4">
                                {funnel.map(stage => {
                                    const pct = total > 0 ? Math.round((stage.count / total) * 100) : 0;
                                    return (
                                        <div key={stage.label}>
                                            <div className="flex items-center justify-between text-[13px] font-medium mb-1.5">
                                                <span>{stage.label}</span>
                                                <span className={muted}>
                                                    {stage.count} ({pct}%)
                                                </span>
                                            </div>
                                            <div className={`h-2.5 rounded-full overflow-hidden bg-ns-surface`}>
                                                <div
                                                    className="h-full rounded-full transition-all duration-500"
                                                    style={{ width: `${Math.max(pct, stage.count > 0 ? 4 : 0)}%`, backgroundColor: stage.color }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Real Time to Interview (Replaces synthetic formula) */}
                        <div className={`rounded-2xl border p-6 flex flex-col justify-between ${card}`}>
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <h2 className="font-medium text-[20px] tracking-[-0.015em]">
                                        {lang === 'tr' ? 'Gerçek Başvuru → Görüşme Süresi' : 'Real Application → Interview Time'}
                                    </h2>
                                    <Clock className="w-4 h-4 text-ns-ink" />
                                </div>
                                <p className={`text-[13px] mb-4 ${muted}`}>
                                    {lang === 'tr'
                                        ? 'Başvuru tarihi ile mülakat tarihi arasındaki gerçek gün farkından hesaplanır.'
                                        : 'Calculated from actual days between application date and interview date.'}
                                </p>
                            </div>

                            {realResponseStats.samples.length === 0 ? (
                                <div
                                    className={`rounded-2xl border border-dashed p-6 text-center text-sm border-ns-border text-ns-muted`}
                                >
                                    {lang === 'tr'
                                        ? 'Henüz mülakat tarihi girilmiş başvuru yok. Başvuru düzenlerken "Mülakat Tarihi" eklediğinde gerçek yanıt süren burada görünür.'
                                        : 'No applications have an interview date yet. Add an interview date to any role to measure your real response time.'}
                                </div>
                            ) : (
                                <div className="space-y-2.5">
                                    {realResponseStats.samples.map((s, idx) => (
                                        <div
                                            key={`${s.company}-${idx}`}
                                            className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm bg-ns-bg`}
                                        >
                                            <span className="font-medium truncate">{s.company}</span>
                                            <span className="text-[13px] font-medium text-ns-ink shrink-0">
                                                {s.days} {lang === 'tr' ? 'gün' : 'days'}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Row 3: Platform + CV Version + Weekday Heatmap */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                        {/* Platform Performance */}
                        <div className={`rounded-2xl border p-6 ${card}`}>
                            <h2 className="font-medium text-[20px] tracking-[-0.015em] mb-4">
                                {lang === 'tr' ? 'Platform Performansı' : 'Platform Performance'}
                            </h2>
                            <div className="space-y-3">
                                {platformData.map(p => (
                                    <div key={p.name} className="flex items-center justify-between text-sm">
                                        <div>
                                            <div className="font-medium">{p.name}</div>
                                            <div className={`text-[13px] ${muted}`}>
                                                {p.apps} {lang === 'tr' ? 'başvuru' : 'apps'}
                                            </div>
                                        </div>
                                        <span className="rounded-full bg-ns-surface-2 text-ns-ink px-2.5 py-1 text-[13px] font-medium">
                                            {percent(p.rate)}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* CV Version Performance */}
                        <div className={`rounded-2xl border p-6 ${card}`}>
                            <h2 className="font-medium text-[20px] tracking-[-0.015em] mb-4">
                                {lang === 'tr' ? 'CV Versiyon Başarısı' : 'CV Version Success'}
                            </h2>
                            <div className="space-y-3">
                                {cvData.map(c => (
                                    <div key={c.name} className="flex items-center justify-between text-sm">
                                        <div className="min-w-0">
                                            <div className="font-medium truncate">{c.name}</div>
                                            <div className={`text-[13px] ${muted}`}>
                                                {c.apps} {lang === 'tr' ? 'başvuru' : 'apps'}
                                            </div>
                                        </div>
                                        <span className="rounded-full bg-ns-surface-2 text-ns-ink px-2.5 py-1 text-[13px] font-medium shrink-0">
                                            {percent(c.rate)}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Weekday Heatmap */}
                        <div className={`rounded-2xl border p-6 ${card}`}>
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="font-medium text-[20px] tracking-[-0.015em]">
                                    {lang === 'tr' ? 'Haftalık Aktivite' : 'Weekday Activity'}
                                </h2>
                                <Flame className="w-4 h-4 text-ns-ink" />
                            </div>
                            <div className="grid grid-cols-7 gap-2 pt-2">
                                {weekdayData.map(d => (
                                    <div key={d.day} className="flex flex-col items-center gap-1.5">
                                        <div
                                            className="w-full aspect-square rounded-xl flex items-center justify-center text-[13px] font-medium transition-colors"
                                            style={{
                                                backgroundColor:
                                                    d.count === 0
                                                        ? 'var(--ns-surface-2)'
                                                        : `color-mix(in srgb, var(--ns-ink) ${Math.round(14 + d.ratio * 86)}%, var(--ns-surface))`,
                                                color: d.ratio >= 0.4 ? 'var(--ns-bg)' : '#09090b',
                                            }}
                                        >
                                            {d.count}
                                        </div>
                                        <span className={`text-[12px] font-medium ${muted}`}>{d.day}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default Analytics;
