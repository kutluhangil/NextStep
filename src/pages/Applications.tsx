import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    Search,
    ArrowDown,
    ArrowUp,
    Download,
    X,
    Pencil,
    Trash2,
    LayoutGrid,
    List,
    Tag,
    Plus,
    ArrowUpRight,
    Filter,
} from 'lucide-react';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { useAppStore } from '../store/useAppStore';
import type { Application, ApplicationStatus } from '../store/useAppStore';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../lib/i18n';
import { STATUS_BADGE, statusLabel } from '../lib/applicationStatus';

const ALL_STATUSES: ApplicationStatus[] = [
    'Süreçte',
    'Görüşme Bekleniyor',
    'Teknik Mülakat',
    'İK Mülakatı',
    'Vaka / Ödev',
    'Teklif Alındı',
    'Olumlu',
    'Reddedildi',
    'İptal',
    'Yanıt Yok',
];

const Applications = () => {
    const { t, lang } = useLanguage();
    useDocumentTitle(t('apps.title'));

    const applications = useAppStore(s => s.applications);
    const updateApplicationAsync = useAppStore(s => s.updateApplicationAsync);
    const deleteApplicationAsync = useAppStore(s => s.deleteApplicationAsync);
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [tagFilter, setTagFilter] = useState('');
    const [sortField, setSortField] = useState<'date' | 'companyName'>('date');
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
    const [viewMode, setViewMode] = useState<'list' | 'kanban'>('list');
    const [selectedApp, setSelectedApp] = useState<Application | null>(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
    const [deleting, setDeleting] = useState(false);
    const [updatingId, setUpdatingId] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [exporting, setExporting] = useState<null | 'excel' | 'pdf'>(null);

    const PAGE_SIZE = 10;
    const dateLocale = t('locale');

    const filtered = useMemo(() => {
        const q = searchTerm.trim().toLowerCase();
        const tq = tagFilter.trim().toLowerCase();
        return applications
            .filter(app => {
                if (statusFilter && app.status !== statusFilter) return false;
                if (q) {
                    const hit =
                        app.companyName.toLowerCase().includes(q) ||
                        app.position.toLowerCase().includes(q) ||
                        (app.platform || '').toLowerCase().includes(q) ||
                        (app.city || '').toLowerCase().includes(q);
                    if (!hit) return false;
                }
                if (tq && !(app.tags || '').toLowerCase().includes(tq)) return false;
                return true;
            })
            .sort((a, b) => {
                const dir = sortOrder === 'asc' ? 1 : -1;
                if (sortField === 'companyName') return a.companyName.localeCompare(b.companyName) * dir;
                return (new Date(a.date).getTime() - new Date(b.date).getTime()) * dir;
            });
    }, [applications, searchTerm, statusFilter, tagFilter, sortField, sortOrder]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const safePage = Math.min(page, totalPages);
    const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

    const handleStatusChange = async (app: Application, nextStatus: ApplicationStatus) => {
        setUpdatingId(app.id);
        try {
            await updateApplicationAsync(app.id, { status: nextStatus });
            if (selectedApp?.id === app.id) {
                setSelectedApp({ ...selectedApp, status: nextStatus });
            }
        } finally {
            setUpdatingId(null);
        }
    };

    const handleConfirmDelete = async () => {
        if (!confirmDeleteId) return;
        setDeleting(true);
        try {
            await deleteApplicationAsync(confirmDeleteId);
            if (selectedApp?.id === confirmDeleteId) setSelectedApp(null);
            setConfirmDeleteId(null);
        } finally {
            setDeleting(false);
        }
    };

    const handleExportExcel = () => {
        setExporting('excel');
        try {
            const rows = filtered.map(a => ({
                Firma: a.companyName,
                Pozisyon: a.position,
                Durum: a.status,
                Tarih: a.date,
                Çalışma: a.workType,
                Şehir: a.city,
                Platform: a.platform,
                CV: a.cvVersion,
                Maaş: [a.salaryMin, a.salaryMax].filter(Boolean).join(' - ') + (a.salaryCurrency ? ` ${a.salaryCurrency}` : ''),
                Takip: a.followUpDate,
                Etiketler: a.tags,
            }));
            const ws = XLSX.utils.json_to_sheet(rows);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'NextStep');
            XLSX.writeFile(wb, `nextstep-basvurular-${new Date().toISOString().split('T')[0]}.xlsx`);
        } finally {
            setExporting(null);
        }
    };

    const handleExportPdf = () => {
        setExporting('pdf');
        try {
            const doc = new jsPDF({ orientation: 'landscape' });
            doc.setFontSize(16);
            doc.text('NextStep — Applications Report', 14, 16);
            autoTable(doc, {
                startY: 22,
                head: [['Company', 'Position', 'Status', 'Date', 'Work', 'Platform', 'CV']],
                body: filtered.map(a => [
                    a.companyName,
                    a.position,
                    a.status,
                    a.date,
                    a.workType || '—',
                    a.platform || '—',
                    a.cvVersion || '—',
                ]),
                styles: { fontSize: 9 },
                headStyles: { fillColor: [10, 10, 10] },
            });
            doc.save(`nextstep-basvurular-${new Date().toISOString().split('T')[0]}.pdf`);
        } finally {
            setExporting(null);
        }
    };

    const card = 'bg-ns-surface border-transparent text-ns-ink';
    const muted = 'text-ns-muted';
    const inputCls = 'rounded-xl border border-ns-border bg-ns-bg px-3.5 py-2.5 text-sm text-ns-ink placeholder:text-ns-muted outline-none focus:border-ns-ink focus:bg-ns-bg';

    const hasFilters = Boolean(searchTerm || statusFilter || tagFilter);

    return (
        <div className="mx-auto max-w-[1440px] lg:px-8 px-4 sm:px-6 pt-7 pb-10 space-y-5">
            {/* ── Header ─────────────────────────────── */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div>
                        <p className={`text-[15px] ${muted}`}>
                            {t('apps.trackLabel')} · {filtered.length} {t('apps.pagination')}
                        </p>
                        <h1 className="mt-1 ns-page-title">
                            {t('apps.allApps')}
                        </h1>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    {/* View Switcher Pill */}
                    <div
                        className={`inline-flex rounded-xl border p-1 bg-ns-bg border-ns-border`}
                    >
                        <button
                            type="button"
                            onClick={() => setViewMode('list')}
                            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                                viewMode === 'list'
                                    ? 'bg-ns-ink text-ns-bg'
                                    : muted
                            }`}
                        >
                            <List className="w-3.5 h-3.5" />
                            {t('apps.list')}
                        </button>
                        <button
                            type="button"
                            onClick={() => setViewMode('kanban')}
                            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                                viewMode === 'kanban'
                                    ? 'bg-ns-ink text-ns-bg'
                                    : muted
                            }`}
                        >
                            <LayoutGrid className="w-3.5 h-3.5" />
                            {t('apps.kanban')}
                        </button>
                    </div>

                    <button
                        type="button"
                        onClick={handleExportExcel}
                        disabled={exporting !== null || filtered.length === 0}
                        className="ns-btn-outline inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] disabled:opacity-40 cursor-pointer"
                    >
                        <Download className="w-3.5 h-3.5" />
                        Excel
                    </button>
                    <button
                        type="button"
                        onClick={handleExportPdf}
                        disabled={exporting !== null || filtered.length === 0}
                        className="ns-btn-outline inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] disabled:opacity-40 cursor-pointer"
                    >
                        <Download className="w-3.5 h-3.5" />
                        PDF
                    </button>
                </div>
            </div>

            {/* ── Filter Bar ──────────────────────────────────────── */}
            <div className={`rounded-2xl border p-3.5 flex flex-wrap items-center gap-2.5 ${card}`}>
                <div className="relative flex-1 min-w-[200px]">
                    <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${muted}`} />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={e => { setSearchTerm(e.target.value); setPage(1); }}
                        placeholder={t('apps.searchPlaceholder')}
                        className={`w-full pl-10 ${inputCls}`}
                    />
                </div>

                <div className="relative min-w-[160px]">
                    <Filter className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${muted}`} />
                    <select
                        value={statusFilter}
                        onChange={e => { setStatusFilter(e.target.value); setPage(1); }}
                        className={`w-full pl-9 pr-3 ${inputCls}`}
                    >
                        <option value="">{t('apps.allStatuses')}</option>
                        {ALL_STATUSES.map(s => (
                            <option key={s} value={s}>{statusLabel(s, lang)}</option>
                        ))}
                    </select>
                </div>

                <div className="relative w-[150px]">
                    <Tag className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${muted}`} />
                    <input
                        type="text"
                        value={tagFilter}
                        onChange={e => { setTagFilter(e.target.value); setPage(1); }}
                        placeholder={t('apps.tagPlaceholder')}
                        className={`w-full pl-9 ${inputCls}`}
                    />
                </div>

                <button
                    type="button"
                    onClick={() => {
                        if (sortField === 'date') setSortOrder(o => (o === 'desc' ? 'asc' : 'desc'));
                        else { setSortField('date'); setSortOrder('desc'); }
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2.5 text-[13px] font-medium cursor-pointer border-ns-border bg-ns-bg text-ns-ink`}
                >
                    {sortOrder === 'desc' ? <ArrowDown className="w-3.5 h-3.5" /> : <ArrowUp className="w-3.5 h-3.5" />}
                    {lang === 'tr' ? 'Tarih' : 'Date'}
                </button>

                {hasFilters && (
                    <button
                        type="button"
                        onClick={() => { setSearchTerm(''); setStatusFilter(''); setTagFilter(''); setPage(1); }}
                        className="inline-flex items-center gap-1 text-[13px] font-medium text-ns-ink hover:underline px-2 cursor-pointer"
                    >
                        <X className="w-3.5 h-3.5" />
                        {t('apps.clearFilters')}
                    </button>
                )}
            </div>

            {/* ── Empty State ─────────────────────────────────────── */}
            {filtered.length === 0 ? (
                <div className={`rounded-2xl border px-6 py-16 text-center flex flex-col items-center ${card}`}>
                    <h3 className="mt-3 font-medium text-xl">
                        {hasFilters ? t('apps.noResult') : t('apps.noAppsTitle')}
                    </h3>
                    <p className={`mt-1 text-sm max-w-sm ${muted}`}>
                        {hasFilters ? t('apps.noResultSub') : t('apps.noAppsSub')}
                    </p>
                    {hasFilters ? (
                        <button
                            type="button"
                            onClick={() => { setSearchTerm(''); setStatusFilter(''); setTagFilter(''); }}
                            className="mt-5 ns-btn-outline px-5 py-2.5 text-sm cursor-pointer"
                        >
                            {t('apps.clearFilters')}
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={() => navigate('/add')}
                            className="mt-5 ns-btn-primary inline-flex items-center gap-1.5 px-5 py-2.5 text-sm cursor-pointer"
                        >
                            <Plus className="w-4 h-4" />
                            {lang === 'tr' ? 'Başvuru Ekle' : 'Add Application'}
                        </button>
                    )}
                </div>
            ) : viewMode === 'list' ? (
                /* ── LIST VIEW ─────────────────────────────────────── */
                <div className={`rounded-2xl border overflow-hidden ${card}`}>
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
                                    <th className="py-3.5 px-4 hidden lg:table-cell">{t('col.cv')}</th>
                                    <th className="py-3.5 pl-4 pr-6 text-right">{lang === 'tr' ? 'İşlemler' : 'Actions'}</th>
                                </tr>
                            </thead>
                            <tbody className="max-sm:block">
                                {paginated.map(app => (
                                    <tr
                                        key={app.id}
                                        onClick={() => setSelectedApp(app)}
                                        className={`max-sm:grid max-sm:grid-cols-[1fr_auto] max-sm:items-center border-b last:border-b-0 cursor-pointer transition-colors border-ns-border hover:bg-ns-bg`}
                                    >
                                        <td className="py-4 pl-6 pr-4">
                                            <div className="font-medium text-[14px]">{app.companyName}</div>
                                            <div className={`text-[12.5px] ${muted}`}>
                                                {app.position}
                                                {app.workType && app.workType !== 'Belirtilmedi' ? ` · ${app.workType}` : ''}
                                            </div>
                                        </td>
                                        <td className="py-4 px-4 max-sm:order-3 max-sm:pt-0 max-sm:pl-6" onClick={e => e.stopPropagation()}>
                                            <select
                                                value={app.status}
                                                disabled={updatingId === app.id}
                                                onChange={e => handleStatusChange(app, e.target.value as ApplicationStatus)}
                                                className={`rounded-full border px-2.5 py-1 text-[12.5px] font-medium outline-none cursor-pointer ${
                                                    STATUS_BADGE[app.status] ?? 'bg-zinc-500/10 text-ns-muted border-zinc-500/20'
                                                }`}
                                            >
                                                {ALL_STATUSES.map(s => (
                                                    <option key={s} value={s} className="bg-ns-bg text-black ">
                                                        {statusLabel(s, lang)}
                                                    </option>
                                                ))}
                                            </select>
                                        </td>
                                        <td className={`py-4 px-4 text-[13px] max-sm:order-4 max-sm:pt-0 max-sm:pr-6 max-sm:text-right ${muted}`}>
                                            {new Date(app.date).toLocaleDateString(dateLocale)}
                                        </td>
                                        <td className={`py-4 px-4 text-[13px] hidden md:table-cell ${muted}`}>
                                            {app.platform || '—'}
                                        </td>
                                        <td className={`py-4 px-4 text-[13px] hidden lg:table-cell ${muted}`}>
                                            {app.cvVersion || '—'}
                                        </td>
                                        <td className="max-sm:order-2 py-4 pl-4 pr-6 text-right" onClick={e => e.stopPropagation()}>
                                            <div className="inline-flex items-center gap-1">
                                                {app.jobLink && (
                                                    <a
                                                        href={app.jobLink}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        title={t('apps.open')}
                                                        className={`p-2 rounded-lg transition-colors hover:bg-ns-surface-2 text-ns-muted hover:text-ns-ink`}
                                                    >
                                                        <ArrowUpRight className="w-4 h-4" />
                                                    </a>
                                                )}
                                                <button
                                                    type="button"
                                                    onClick={() => navigate(`/edit/${app.id}`)}
                                                    title={t('action.edit')}
                                                    className={`p-2 rounded-lg transition-colors cursor-pointer hover:bg-ns-surface-2 text-ns-muted hover:text-ns-ink`}
                                                >
                                                    <Pencil className="w-4 h-4" />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setConfirmDeleteId(app.id)}
                                                    title={t('action.delete')}
                                                    className={`p-2 rounded-lg transition-colors cursor-pointer hover:bg-rose-500/10 text-ns-muted hover:text-rose-600`}
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className={`px-6 py-3.5 border-t flex items-center justify-between text-[13px] border-ns-border`}>
                            <span className={muted}>
                                {safePage} / {totalPages} ({filtered.length} {t('apps.pagination')})
                            </span>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    disabled={safePage <= 1}
                                    onClick={() => setPage(p => Math.max(1, p - 1))}
                                    className="ns-btn-outline px-3 py-1.5 disabled:opacity-40 cursor-pointer"
                                >
                                    ←
                                </button>
                                <button
                                    type="button"
                                    disabled={safePage >= totalPages}
                                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                    className="ns-btn-outline px-3 py-1.5 disabled:opacity-40 cursor-pointer"
                                >
                                    →
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            ) : (
                /* ── KANBAN VIEW ───────────────────────────────────── */
                <div className="overflow-x-auto pb-4">
                    <div className="flex gap-3.5 min-w-max">
                        {ALL_STATUSES.map(status => {
                            const colApps = filtered.filter(a => a.status === status);
                            return (
                                <div
                                    key={status}
                                    className={`w-[268px] rounded-2xl border p-3 flex flex-col gap-2.5 bg-ns-surface border-transparent`}
                                >
                                    <div className="flex items-center justify-between px-1">
                                        <span className="text-[15px] font-medium truncate">
                                            {statusLabel(status, lang)}
                                        </span>
                                        <span className={`rounded-full border px-2 py-0.5 text-[12px] font-medium ${STATUS_BADGE[status]}`}>
                                            {colApps.length}
                                        </span>
                                    </div>

                                    <div className="flex flex-col gap-2 min-h-[100px]">
                                        {colApps.map(app => (
                                            <motion.div
                                                layout
                                                key={app.id}
                                                onClick={() => setSelectedApp(app)}
                                                className={`rounded-2xl border p-3.5 cursor-pointer transition-transform hover:-translate-y-0.5 border-transparent bg-ns-bg`}
                                            >
                                                <div className="flex items-start justify-between gap-2">
                                                    <div className="min-w-0">
                                                        <p className="text-[13.5px] font-medium truncate">{app.companyName}</p>
                                                        <p className={`text-[12px] truncate ${muted}`}>{app.position}</p>
                                                    </div>
                                                    {app.priority === 'Yüksek' && (
                                                        <span className="shrink-0 rounded-full bg-rose-500/15 text-rose-500 px-2 py-0.5 text-[10px] font-medium">
                                                            !
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="mt-3 flex items-center justify-between gap-2" onClick={e => e.stopPropagation()}>
                                                    <select
                                                        value={app.status}
                                                        disabled={updatingId === app.id}
                                                        onChange={e => handleStatusChange(app, e.target.value as ApplicationStatus)}
                                                        className={`max-w-[140px] rounded-lg border px-2 py-1 text-[12px] font-medium outline-none cursor-pointer bg-ns-bg border-ns-border text-ns-ink`}
                                                    >
                                                        {ALL_STATUSES.map(s => (
                                                            <option key={s} value={s}>{statusLabel(s, lang)}</option>
                                                        ))}
                                                    </select>
                                                    <div className="flex items-center gap-1">
                                                        <button
                                                            type="button"
                                                            onClick={() => navigate(`/edit/${app.id}`)}
                                                            className={`p-1.5 rounded-lg ${muted} hover:text-ns-ink cursor-pointer`}
                                                        >
                                                            <Pencil className="w-3.5 h-3.5" />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => setConfirmDeleteId(app.id)}
                                                            className={`p-1.5 rounded-lg ${muted} hover:text-rose-500 cursor-pointer`}
                                                        >
                                                            <Trash2 className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                        {colApps.length === 0 && (
                                            <div className={`py-8 text-center text-[13px] ${muted}`}>{t('apps.kanbanEmpty')}</div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* ── Detail Modal ────────────────────────────────────── */}
            <AnimatePresence>
                {selectedApp && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedApp(null)}
                        className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 12 }}
                            onClick={e => e.stopPropagation()}
                            className={`w-full max-w-[560px] max-h-[85vh] overflow-y-auto rounded-2xl border p-6 shadow-2xl ${card}`}
                        >
                            <div className="flex items-start justify-between gap-4 pb-4 border-b border-black/8 ">
                                <div>
                                    <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-[12px] font-medium mb-2 ${STATUS_BADGE[selectedApp.status]}`}>
                                        {statusLabel(selectedApp.status, lang)}
                                    </span>
                                    <h2 className="font-medium text-2xl">{selectedApp.companyName}</h2>
                                    <p className={`text-sm ${muted}`}>{selectedApp.position}</p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setSelectedApp(null)}
                                    className="p-2 rounded-xl hover:bg-black/5 cursor-pointer"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="py-5 grid grid-cols-2 gap-3 text-sm">
                                {[
                                    [t('apps.appDate'), new Date(selectedApp.date).toLocaleDateString(dateLocale)],
                                    [t('col.platform'), selectedApp.platform || '—'],
                                    [t('add.workType'), `${selectedApp.workType || '—'} · ${selectedApp.city || '—'}`],
                                    [t('col.cv'), selectedApp.cvVersion || '—'],
                                    [t('apps.hrExpert'), selectedApp.hrName || selectedApp.hrEmail || '—'],
                                    [t('apps.interviewDate'), selectedApp.interviewDate ? new Date(selectedApp.interviewDate).toLocaleDateString(dateLocale) : '—'],
                                    [t('apps.followUpDate'), selectedApp.followUpDate ? new Date(selectedApp.followUpDate).toLocaleDateString(dateLocale) : '—'],
                                    [
                                        t('apps.salaryRange'),
                                        selectedApp.salaryMin || selectedApp.salaryMax
                                            ? `${selectedApp.salaryMin || '?'} - ${selectedApp.salaryMax || '?'} ${selectedApp.salaryCurrency}`
                                            : '—',
                                    ],
                                ].map(([k, v]) => (
                                    <div key={k} className={`rounded-xl p-3 bg-ns-bg`}>
                                        <div className={`text-[12px] font-medium  ${muted}`}>{k}</div>
                                        <div className="font-medium mt-0.5 truncate">{v}</div>
                                    </div>
                                ))}
                            </div>

                            {(selectedApp.motivation || selectedApp.interviewNotes || selectedApp.notes) && (
                                <div className="space-y-3 pb-4 text-sm">
                                    {selectedApp.motivation && (
                                        <div>
                                            <div className={`text-[13px] font-medium uppercase mb-1 ${muted}`}>{t('apps.motivationLetter')}</div>
                                            <p className="whitespace-pre-wrap leading-relaxed">{selectedApp.motivation}</p>
                                        </div>
                                    )}
                                    {selectedApp.interviewNotes && (
                                        <div>
                                            <div className={`text-[13px] font-medium uppercase mb-1 ${muted}`}>{t('apps.interviewNotes')}</div>
                                            <p className="whitespace-pre-wrap leading-relaxed">{selectedApp.interviewNotes}</p>
                                        </div>
                                    )}
                                    {selectedApp.notes && (
                                        <div>
                                            <div className={`text-[13px] font-medium uppercase mb-1 ${muted}`}>{t('apps.processNotes')}</div>
                                            <p className="whitespace-pre-wrap leading-relaxed">{selectedApp.notes}</p>
                                        </div>
                                    )}
                                </div>
                            )}

                            <div className="pt-4 border-t border-black/8 flex items-center justify-between gap-2">
                                <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(selectedApp.id)}
                                    className="rounded-xl px-4 py-2 text-[13px] font-medium text-rose-600 hover:bg-rose-500/10 cursor-pointer"
                                >
                                    {t('action.delete')}
                                </button>
                                <div className="flex items-center gap-2">
                                    {selectedApp.jobLink && (
                                        <a
                                            href={selectedApp.jobLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="ns-btn-outline px-4 py-2 text-[13px] inline-flex items-center gap-1"
                                        >
                                            {t('apps.open')}
                                            <ArrowUpRight className="w-3.5 h-3.5" />
                                        </a>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => navigate(`/edit/${selectedApp.id}`)}
                                        className="ns-btn-primary px-4 py-2 text-[13px] cursor-pointer"
                                    >
                                        {t('action.edit')}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── Delete Confirmation Modal ───────────────────────── */}
            <AnimatePresence>
                {confirmDeleteId && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setConfirmDeleteId(null)}
                        className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            onClick={e => e.stopPropagation()}
                            className={`w-full max-w-[400px] rounded-2xl border p-6 shadow-2xl ${card}`}
                        >
                            <h3 className="font-medium text-xl">{t('apps.deleteTitle')}</h3>
                            <p className={`mt-2 text-sm ${muted}`}>{t('apps.deleteMsg')}</p>
                            <div className="mt-6 flex justify-end gap-2.5">
                                <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(null)}
                                    className="ns-btn-outline px-4 py-2 text-[13px] cursor-pointer"
                                >
                                    {t('action.cancel')}
                                </button>
                                <button
                                    type="button"
                                    disabled={deleting}
                                    onClick={handleConfirmDelete}
                                    className="rounded-xl bg-rose-600 px-4 py-2 text-[13px] font-medium text-white hover:bg-rose-700 disabled:opacity-50 cursor-pointer"
                                >
                                    {deleting ? t('action.deleting') : t('apps.confirmDelete')}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Applications;
