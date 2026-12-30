import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { MascotAvatar, type MascotId } from '../mascots';
import { useLanguage } from '../../lib/i18n';

interface GalleryTile {
    title: { tr: string; en: string };
    badge: { tr: string; en: string };
    bg: string;
    dark?: boolean;
    dot: string;
    mascot?: MascotId;
    metric?: string;
}

const ROW_1: GalleryTile[] = [
    { title: { tr: 'Süreçte', en: 'In Progress' }, badge: { tr: 'Aşama 01', en: 'Stage 01' }, bg: 'bg-[#F4F8FF]', dot: '#2D7FF9', mascot: 'bot' },
    { title: { tr: 'İK Mülakatı', en: 'HR Interview' }, badge: { tr: 'Aşama 02', en: 'Stage 02' }, bg: 'bg-[#FFF0FA]', dot: '#EC4899', mascot: 'beats' },
    { title: { tr: 'Teknik Mülakat', en: 'Tech Round' }, badge: { tr: 'Aşama 03', en: 'Stage 03' }, bg: 'bg-[#0F1117]', dark: true, dot: '#00DDB3', metric: '2/3 tur' },
    { title: { tr: 'Vaka / Ödev', en: 'Case Study' }, badge: { tr: 'Aşama 04', en: 'Stage 04' }, bg: 'bg-[#FFF6E5]', dot: '#F59E0B', mascot: 'duo' },
    { title: { tr: 'Teklif Alındı', en: 'Offer Received' }, badge: { tr: 'Kazandın!', en: 'Won!' }, bg: 'bg-[#E6FCF5]', dot: '#009F93', mascot: 'star' },
];

const ROW_2: GalleryTile[] = [
    { title: { tr: 'Uzaktan Roller', en: 'Remote Roles' }, badge: { tr: 'Filtre', en: 'Filter' }, bg: 'bg-[#F5F3FF]', dot: '#8B5CF6', mascot: 'tri' },
    { title: { tr: 'ATS Skoru 88', en: 'ATS Score 88' }, badge: { tr: 'PDF', en: 'PDF' }, bg: 'bg-[#09090B]', dark: true, dot: '#00E2B5', metric: '88 / 100' },
    { title: { tr: 'Takip Hatırlatma', en: 'Follow-up Alert' }, badge: { tr: 'Bugün', en: 'Today' }, bg: 'bg-[#ECFDF5]', dot: '#10B981', mascot: 'mint' },
    { title: { tr: 'Excel Dışa Aktar', en: 'Export .xlsx' }, badge: { tr: 'Rapor', en: 'Report' }, bg: 'bg-[#FFF7ED]', dot: '#F97316', metric: 'XLSX · PDF' },
    { title: { tr: 'Maaş Karşılaştır', en: 'Salary Compare' }, badge: { tr: 'Aylık/Yıllık', en: 'Comp' }, bg: 'bg-[#EFF6FF]', dot: '#2563EB', metric: 'TRY · USD · EUR' },
];

const ROW_3: GalleryTile[] = [
    { title: { tr: 'Görüşme Bekleniyor', en: 'Awaiting Call' }, badge: { tr: 'Aktif', en: 'Active' }, bg: 'bg-[#FEFCE8]', dot: '#EAB308', mascot: 'star' },
    { title: { tr: 'CV v3.2', en: 'CV v3.2' }, badge: { tr: 'Versiyon', en: 'Version' }, bg: 'bg-[#F4F4F5]', dot: '#09090B', mascot: 'bot' },
    { title: { tr: 'Koyu Tema', en: 'Dark Mode' }, badge: { tr: 'Görünüm', en: 'Theme' }, bg: 'bg-[#141416]', dark: true, dot: '#00C9A7', metric: 'Light / Dark' },
    { title: { tr: 'Etiket Filtresi', en: 'Tag Filter' }, badge: { tr: '#frontend', en: '#frontend' }, bg: 'bg-[#FDF2F8]', dot: '#DB2777', mascot: 'beats' },
    { title: { tr: 'JSON Yedek', en: 'JSON Backup' }, badge: { tr: 'Taşınabilir', en: 'Portable' }, bg: 'bg-[#F0FDFA]', dot: '#009F93', mascot: 'mint' },
];

export const StatusGallerySection: React.FC = () => {
    const [query, setQuery] = useState('');
    const { lang } = useLanguage();
    const navigate = useNavigate();

    const matches = (tile: GalleryTile) => {
        if (!query.trim()) return true;
        const q = query.toLowerCase();
        return (
            tile.title.tr.toLowerCase().includes(q) ||
            tile.title.en.toLowerCase().includes(q) ||
            tile.badge.tr.toLowerCase().includes(q) ||
            tile.badge.en.toLowerCase().includes(q)
        );
    };

    const renderRow = (items: GalleryTile[], dirClass: string) => {
        const doubled = [...items, ...items];
        return (
            <div className="overflow-hidden py-1.5">
                <div className={`${dirClass} gap-4`}>
                    {doubled.map((tile, idx) => {
                        const hit = matches(tile);
                        return (
                            <div
                                key={`${tile.title.en}-${idx}`}
                                className={`shrink-0 w-[240px] sm:w-[270px] h-[156px] rounded-[22px] border p-4 flex flex-col justify-between transition-all ${tile.bg} ${
                                    tile.dark ? 'border-white/10 text-white' : 'border-[#e4e4e7]/80 text-[#09090b]'
                                } ${hit ? 'opacity-100 scale-100' : 'opacity-25 scale-95'}`}
                            >
                                <div className="flex items-center justify-between">
                                    <span
                                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                            tile.dark ? 'bg-white/10 text-zinc-200' : 'bg-white text-zinc-700 border border-black/5'
                                        }`}
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: tile.dot }} />
                                        {tile.badge[lang]}
                                    </span>
                                </div>

                                <div className="flex items-end justify-between gap-2">
                                    <div className="font-display font-bold text-[17px] leading-tight">
                                        {tile.title[lang]}
                                    </div>
                                    {tile.mascot ? (
                                        <div className="shrink-0 -mb-2 -mr-1">
                                            <MascotAvatar id={tile.mascot} size={58} mood="idle" />
                                        </div>
                                    ) : (
                                        <span className="font-display font-bold text-[15px] text-[#00ddb3] shrink-0">
                                            {tile.metric}
                                        </span>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    return (
        <section className="py-16 sm:py-24 bg-white overflow-hidden">
            <div className="mx-auto max-w-[1240px] px-5 sm:px-8 text-center">
                <h2
                    className="font-display font-bold tracking-[-0.04em] text-[#09090b] leading-[1.06] max-w-[740px] mx-auto"
                    style={{ fontSize: 'clamp(32px, 4.5vw, 56px)' }}
                >
                    {lang === 'tr'
                        ? 'Her başvuru aşaması için canlı takip akışı'
                        : 'A lively tracking library for every career stage'}
                </h2>
                <p className="mt-4 text-[16px] text-[#71717a] max-w-[520px] mx-auto">
                    {lang === 'tr'
                        ? '10 hazır başvuru durumu, filtreler, CV versiyonları ve canlı karakterlerle kontrol hep sende.'
                        : '10 ready-to-use statuses, smart filters, CV versions, and animated companions keeping you on track.'}
                </p>

                {/* Interactive Search Pill (LottieFiles Section 3 signature) */}
                <div className="mt-7 max-w-[460px] mx-auto relative">
                    <Search className="w-4 h-4 text-[#71717a] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                        type="text"
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        placeholder={
                            lang === 'tr'
                                ? 'Aşama veya özellik ara (ör. Mülakat, ATS, Teklif)...'
                                : 'Search stages or tools (e.g. Interview, ATS, Offer)...'
                        }
                        className="w-full rounded-[12px] border border-[#d4d4d8] bg-white pl-11 pr-14 py-3 text-[14px] text-[#09090b] placeholder:text-[#a1a1aa] focus:outline-none focus:border-[#009f93] focus:ring-2 focus:ring-[#009f93]/15 transition-all"
                    />
                    <span className="hidden sm:inline-flex items-center rounded-md border border-[#e4e4e7] bg-[#fafafa] px-1.5 py-0.5 text-[11px] font-mono text-[#71717a] absolute right-3 top-1/2 -translate-y-1/2">
                        ⌘K
                    </span>
                </div>
            </div>

            {/* 3 Marquee Rows with Soft Bottom Fade + Centered Teal CTA */}
            <div className="relative mt-11 space-y-2.5">
                {renderRow(ROW_1, 'ns-marquee-left')}
                {renderRow(ROW_2, 'ns-marquee-right')}
                {renderRow(ROW_3, 'ns-marquee-left')}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/80 to-transparent" />
                <div className="relative z-10 -mt-10 flex justify-center">
                    <button
                        type="button"
                        onClick={() => navigate('/register')}
                        className="ns-btn-teal px-6 py-3 text-[14px] shadow-lg cursor-pointer"
                    >
                        {lang === 'tr' ? 'Tüm Özellikleri Ücretsiz Dene' : 'Try All Features Free'}
                    </button>
                </div>
            </div>
        </section>
    );
};
