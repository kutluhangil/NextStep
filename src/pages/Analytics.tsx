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
import { Plus, TrendingUp, Target, Clock, Award, Layers, Flame } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useDark } from '../hooks/useDark';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../lib/i18n';
import { DuoMascot, WalkingMascotStage } from '../components/mascots';

const PALETTE = ['#009f93', '#2d7ff9', '#f4b400', '#9b6bff', '#ff7a2f', '#ff6bd6', '#10b981'];

const Analytics = () => {
    const { lang } = useLanguage();
    useDocumentTitle(lang === 'tr' ? 'Analiz' : 'Analytics');
    const applications = useAppStore(s => s.applications);
    const isDark = useDark();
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
        { label: lang === 'tr' ? 'Toplam Başvuru' : 'Applied', count: total, color: '#009f93' },
        { label: lang === 'tr' ? 'Süreç / Değerlendirme' : 'Active / Screening', count: applications.filter(a => ['Süreçte', 'Vaka / Ödev'].includes(a.status)).length, color: '#2d7ff9' },
        { label: lang === 'tr' ? 'Mülakat Aşaması' : 'Interview Rounds', count: applications.filter(a => ['Görüşme Bekleniyor', 'Teknik Mülakat', 'İK Mülakatı'].includes(a.status)).length, color: '#9b6bff' },
        { label: lang === 'tr' ? 'Teklif & Olumlu' : 'Offer / Positive', count: offerCount, color: '#10b981' },
    ];

    const card = isDark ? 'bg-[#141416] border-[#27272a] text-white' : 'bg-white border-[#e4e4e7] text-[#09090b]';
    const muted = isDark ? 'text-zinc-400' : 'text-zinc-500';
    const gridStroke = isDark ? '#27272a' : '#f4f4f5';
    const axisColor = isDark ? '#a1a1aa' : '#71717a';

    return (
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 pt-7 pb-10 space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div className="hidden sm:block shrink-0 -my-3">
                        <DuoMascot size={74} mood={total > 0 ? 'wave' : 'idle'} />
                    </div>
                    <div>
                        <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${muted}`}>
                            {lang === 'tr' ? 'İÇGÖRÜLER' : 'INSIGHTS'}
                        </p>
                        <h1 className="mt-0.5 font-display font-bold text-[30px] sm:text-[36px] tracking-[-0.03em]">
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
                <div className={`rounded-[26px] border p-12 text-center flex flex-col items-center ${card}`}>
                    <DuoMascot size={108} mood="wave" />
                    <h2 className="mt-4 font-display font-bold text-2xl">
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
                        className="mt-6 ns-btn-teal inline-flex items-center gap-2 px-5 py-2.5 text-sm cursor-pointer"
                    >
                        <Plus className="w-4 h-4" />
                        {lang === 'tr' ? 'İlk Başvurunu Ekle' : 'Add Your First Application'}
                    </button>
                </div>
            ) : (
                <>
                    {/* Compact walking mascot strip with analytics tips */}
                    <WalkingMascotStage
                        roster={['duo', 'star', 'tri', 'bot']}
                        height={108}
                        compact
                        contextTips={{
                            tr: [
                                `Mülakata dönüşüm oranın %${interviewRate}!`,
                                realResponseStats.avg !== null
                                    ? `Gerçek ortalama mülakat dönüş süren ${realResponseStats.avg} gün.`
                                    : 'Mülakat tarihi girdikçe gerçek yanıt süreni hesaplarım!',
                                `Toplam ${total} başvurudan ${offerCount} olumlu/teklif var.`,
                            ],
                            en: [
                                `Your interview conversion rate is ${interviewRate}%!`,
                                realResponseStats.avg !== null
                                    ? `Average real time to interview: ${realResponseStats.avg} days.`
                                    : 'Add interview dates so I can calculate your real response time!',
                                `${offerCount} offer/positive outcome(s) out of ${total} roles.`,
                            ],
                        }}
                    />

                    {/* Top KPI Row */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            {
                                icon: Layers,
                                label: lang === 'tr' ? 'Toplam Başvuru' : 'Total Applied',
                                value: String(total),
                                color: '#009f93',
                            },
                            {
                                icon: Target,
                                label: lang === 'tr' ? 'Mülakat Dönüşümü' : 'Interview Rate',
                                value: `${interviewRate}%`,
                                color: '#2d7ff9',
                            },
                            {
                                icon: Award,
                                label: lang === 'tr' ? 'Teklif & Olumlu' : 'Offers & Positive',
                                value: String(offerCount),
                                color: '#10b981',
                            },
                            {
                                icon: Clock,
                                label: lang === 'tr' ? 'Ort. Görüşme Süresi' : 'Avg. Time to Interview',
                                value:
                                    realResponseStats.avg !== null
                                        ? `${realResponseStats.avg} ${lang === 'tr' ? 'gün' : 'd'}`
                                        : '—',
                                color: '#f4b400',
                            },
                        ].map(k => {
                            const Icon = k.icon;
                            return (
                                <div key={k.label} className={`rounded-[22px] border p-5 ${card}`}>
                                    <div className="flex items-center justify-between mb-3">
                                        <span className={`text-xs font-semibold ${muted}`}>{k.label}</span>
                                        <span
                                            className="w-8 h-8 rounded-xl flex items-center justify-center"
                                            style={{ backgroundColor: `${k.color}18`, color: k.color }}
                                        >
                                            <Icon className="w-4 h-4" />
                                        </span>
                                    </div>
                                    <div className="font-display font-bold text-[34px] leading-none">{k.value}</div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Charts Row 1: Monthly Trend + Status Donut */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                        <div className={`lg:col-span-7 rounded-[24px] border p-6 ${card}`}>
                            <div className="flex items-center gap-2 mb-5">
                                <TrendingUp className="w-4 h-4 text-[#009f93]" />
                                <h2 className="font-display font-bold text-[17px]">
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
                                                backgroundColor: isDark ? '#18181b' : '#ffffff',
                                                borderColor: isDark ? '#27272a' : '#e4e4e7',
                                                borderRadius: 12,
                                                fontSize: 12,
                                            }}
                                        />
                                        <Bar dataKey="count" fill="#009f93" radius={[8, 8, 0, 0]} maxBarSize={42} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className={`lg:col-span-5 rounded-[24px] border p-6 ${card}`}>
                            <h2 className="font-display font-bold text-[17px] mb-4">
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
                                                backgroundColor: isDark ? '#18181b' : '#ffffff',
                                                borderColor: isDark ? '#27272a' : '#e4e4e7',
                                                borderRadius: 12,
                                                fontSize: 12,
                                            }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {statusData.slice(0, 6).map((s, idx) => (
                                    <span
                                        key={s.name}
                                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                                            isDark ? 'bg-white/5 text-zinc-200' : 'bg-[#fafafa] border border-[#e4e4e7] text-zinc-700'
                                        }`}
                                    >
                                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: PALETTE[idx % PALETTE.length] }} />
                                        {s.name}: {s.value}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Charts Row 2: Conversion Funnel + Real Time-to-Interview */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                        {/* Conversion Funnel */}
                        <div className={`rounded-[24px] border p-6 ${card}`}>
                            <h2 className="font-display font-bold text-[17px] mb-5">
                                {lang === 'tr' ? 'Dönüşüm Hunisi' : 'Conversion Funnel'}
                            </h2>
                            <div className="space-y-4">
                                {funnel.map(stage => {
                                    const pct = total > 0 ? Math.round((stage.count / total) * 100) : 0;
                                    return (
                                        <div key={stage.label}>
                                            <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                                                <span>{stage.label}</span>
                                                <span className={muted}>
                                                    {stage.count} ({pct}%)
                                                </span>
                                            </div>
                                            <div className={`h-2.5 rounded-full overflow-hidden ${isDark ? 'bg-white/8' : 'bg-[#f4f4f5]'}`}>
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
                        <div className={`rounded-[24px] border p-6 flex flex-col justify-between ${card}`}>
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <h2 className="font-display font-bold text-[17px]">
                                        {lang === 'tr' ? 'Gerçek Başvuru → Görüşme Süresi' : 'Real Application → Interview Time'}
                                    </h2>
                                    <Clock className="w-4 h-4 text-[#f4b400]" />
                                </div>
                                <p className={`text-xs mb-4 ${muted}`}>
                                    {lang === 'tr'
                                        ? 'Başvuru tarihi ile mülakat tarihi arasındaki gerçek gün farkından hesaplanır.'
                                        : 'Calculated from actual days between application date and interview date.'}
                                </p>
                            </div>

                            {realResponseStats.samples.length === 0 ? (
                                <div
                                    className={`rounded-2xl border border-dashed p-6 text-center text-sm ${
                                        isDark ? 'border-[#27272a] text-zinc-400' : 'border-[#e4e4e7] text-zinc-500'
                                    }`}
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
                                            className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm ${
                                                isDark ? 'bg-white/[0.03]' : 'bg-[#fafafa]'
                                            }`}
                                        >
                                            <span className="font-semibold truncate">{s.company}</span>
                                            <span className="font-mono text-xs font-bold text-[#009f93] shrink-0">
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
                        <div className={`rounded-[24px] border p-6 ${card}`}>
                            <h2 className="font-display font-bold text-[16px] mb-4">
                                {lang === 'tr' ? 'Platform Performansı' : 'Platform Performance'}
                            </h2>
                            <div className="space-y-3">
                                {platformData.map(p => (
                                    <div key={p.name} className="flex items-center justify-between text-sm">
                                        <div>
                                            <div className="font-semibold">{p.name}</div>
                                            <div className={`text-xs ${muted}`}>
                                                {p.apps} {lang === 'tr' ? 'başvuru' : 'apps'}
                                            </div>
                                        </div>
                                        <span className="rounded-full bg-[#009f93]/12 text-[#009f93] px-2.5 py-1 text-xs font-bold">
                                            %{p.rate}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* CV Version Performance */}
                        <div className={`rounded-[24px] border p-6 ${card}`}>
                            <h2 className="font-display font-bold text-[16px] mb-4">
                                {lang === 'tr' ? 'CV Versiyon Başarısı' : 'CV Version Success'}
                            </h2>
                            <div className="space-y-3">
                                {cvData.map(c => (
                                    <div key={c.name} className="flex items-center justify-between text-sm">
                                        <div className="min-w-0">
                                            <div className="font-semibold truncate">{c.name}</div>
                                            <div className={`text-xs ${muted}`}>
                                                {c.apps} {lang === 'tr' ? 'başvuru' : 'apps'}
                                            </div>
                                        </div>
                                        <span className="rounded-full bg-[#2d7ff9]/12 text-[#2d7ff9] px-2.5 py-1 text-xs font-bold shrink-0">
                                            %{c.rate}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Weekday Heatmap */}
                        <div className={`rounded-[24px] border p-6 ${card}`}>
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="font-display font-bold text-[16px]">
                                    {lang === 'tr' ? 'Haftalık Aktivite' : 'Weekday Activity'}
                                </h2>
                                <Flame className="w-4 h-4 text-[#ff7a2f]" />
                            </div>
                            <div className="grid grid-cols-7 gap-2 pt-2">
                                {weekdayData.map(d => (
                                    <div key={d.day} className="flex flex-col items-center gap-1.5">
                                        <div
                                            className="w-full aspect-square rounded-xl flex items-center justify-center text-xs font-bold transition-colors"
                                            style={{
                                                backgroundColor:
                                                    d.count === 0
                                                        ? isDark
                                                            ? '#1f1f23'
                                                            : '#f4f4f5'
                                                        : `rgba(0, 159, 147, ${0.22 + d.ratio * 0.78})`,
                                                color: d.ratio > 0.5 ? '#ffffff' : isDark ? '#e4e4e7' : '#09090b',
                                            }}
                                        >
                                            {d.count}
                                        </div>
                                        <span className={`text-[11px] font-semibold ${muted}`}>{d.day}</span>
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
