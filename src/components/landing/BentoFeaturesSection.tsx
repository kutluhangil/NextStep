import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileSpreadsheet, FileText, Braces, Cloud, Search, CheckCircle2 } from 'lucide-react';
import { MintMascot } from '../mascots';
import { useLanguage } from '../../lib/i18n';

export const BentoFeaturesSection: React.FC = () => {
    const { lang } = useLanguage();
    const navigate = useNavigate();

    return (
        <section id="bento" className="py-16 sm:py-24 bg-white">
            <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
                {/* Centered Heading (LottieFiles Section 5) */}
                <div className="text-center max-w-[740px] mx-auto">
                    <h2
                        className="font-display font-bold tracking-[-0.04em] text-[#09090b] leading-[1.06]"
                        style={{ fontSize: 'clamp(32px, 4.5vw, 56px)' }}
                    >
                        {lang === 'tr'
                            ? 'İş arayanlar için tasarlanmış modern kariyer akışı'
                            : 'A modern career workflow built for ambitious job seekers'}
                    </h2>
                    <p className="mt-4 text-[16px] text-[#71717a] max-w-[520px] mx-auto">
                        {lang === 'tr'
                            ? 'Başvuru takibi, dışa aktarma, durum güncellemeleri ve bulut senkronizasyonu tek düzenli alanda.'
                            : 'Track applications, export reports, update statuses, and stay synced across devices effortlessly.'}
                    </p>
                    <div className="mt-6 flex items-center justify-center gap-3">
                        <button
                            type="button"
                            onClick={() => navigate('/register')}
                            className="ns-btn-teal px-5 py-2.5 text-[14px] cursor-pointer"
                        >
                            {lang === 'tr' ? 'Hemen Başla' : 'Get started'}
                        </button>
                        <a href="#ats" className="ns-btn-outline px-5 py-2.5 text-[14px]">
                            {lang === 'tr' ? 'ATS Motorunu Gör' : 'Explore ATS'}
                        </a>
                    </div>
                </div>

                {/* Top Bento Row (2/3 + 1/3 stacked) */}
                <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5">
                    {/* Big Workspace Card */}
                    <div className="lg:col-span-7 rounded-[26px] border border-[#e4e4e7] bg-[#fafafa] p-6 sm:p-8 flex flex-col justify-between">
                        <div>
                            <h3 className="font-display font-bold text-[22px] text-[#09090b]">
                                {lang === 'tr' ? 'Kişisel kariyer çalışma alanın' : 'Your personal career workspace'}
                            </h3>
                            <p className="mt-1.5 text-[14.5px] text-[#71717a] max-w-[460px]">
                                {lang === 'tr'
                                    ? 'Başvurularını, notlarını, mülakat tarihlerini ve CV analizini tek güvenli panelde tut.'
                                    : 'Keep every application, interview note, and CV audit organized in one calm hub.'}
                            </p>
                        </div>

                        {/* Clean embedded dashboard preview */}
                        <div className="mt-6 rounded-2xl border border-[#e4e4e7] bg-white p-4 shadow-xs">
                            <div className="grid grid-cols-12 gap-3">
                                <div className="col-span-4 border-r border-[#f4f4f5] pr-3 space-y-1.5">
                                    {(lang === 'tr'
                                        ? ['Genel Bakış', 'Başvurular', 'Kanban', 'Analiz', 'CV & ATS']
                                        : ['Dashboard', 'Applications', 'Kanban', 'Analytics', 'CV & ATS']
                                    ).map((item, idx) => (
                                        <div
                                            key={item}
                                            className={`rounded-lg px-2.5 py-1.5 text-[12px] font-semibold ${
                                                idx === 0 ? 'bg-[#009f93]/10 text-[#009f93]' : 'text-[#71717a]'
                                            }`}
                                        >
                                            {item}
                                        </div>
                                    ))}
                                </div>
                                <div className="col-span-8 grid grid-cols-2 gap-2.5">
                                    {[
                                        { k: lang === 'tr' ? 'Toplam' : 'Total', v: '24', c: 'text-[#09090b]' },
                                        { k: lang === 'tr' ? 'Mülakat' : 'Interviews', v: '6', c: 'text-[#009f93]' },
                                        { k: lang === 'tr' ? 'ATS Skoru' : 'ATS Score', v: '89', c: 'text-[#2d7ff9]' },
                                        { k: lang === 'tr' ? 'Teklif' : 'Offers', v: '2', c: 'text-amber-600' },
                                    ].map(stat => (
                                        <div
                                            key={stat.k}
                                            className="rounded-xl border border-[#f4f4f5] bg-[#fafafa] p-3"
                                        >
                                            <div className="text-[11px] font-medium text-[#71717a]">{stat.k}</div>
                                            <div className={`font-display font-bold text-[24px] leading-tight mt-1 ${stat.c}`}>
                                                {stat.v}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Stack: Export + Status Progress */}
                    <div className="lg:col-span-5 flex flex-col gap-5">
                        {/* Export Card */}
                        <div className="rounded-[26px] border border-[#e4e4e7] bg-[#fafafa] p-6 flex-1 flex flex-col justify-between">
                            <div className="flex items-center gap-2.5 mb-5">
                                <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200/70 flex items-center justify-center">
                                    <FileSpreadsheet className="w-5 h-5 text-emerald-600" />
                                </div>
                                <div className="w-11 h-11 rounded-xl bg-rose-50 border border-rose-200/70 flex items-center justify-center">
                                    <FileText className="w-5 h-5 text-rose-600" />
                                </div>
                                <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-200/70 flex items-center justify-center">
                                    <Braces className="w-5 h-5 text-sky-600" />
                                </div>
                                <span className="ml-auto rounded-full bg-white border border-[#e4e4e7] px-3 py-1 text-[11px] font-bold text-[#09090b]">
                                    XLSX · PDF · JSON
                                </span>
                            </div>
                            <div>
                                <h3 className="font-display font-bold text-[20px] text-[#09090b]">
                                    {lang === 'tr' ? 'Tek tıkla dışa aktar ve yedekle' : 'Export & back up in one click'}
                                </h3>
                                <p className="mt-1 text-[14px] text-[#71717a]">
                                    {lang === 'tr'
                                        ? 'Verin sana ait: Excel tablosu, temiz PDF raporu ya da geri yüklenebilir JSON yedeği indir.'
                                        : 'Your data stays yours: download Excel sheets, clean PDF reports, or portable JSON backups.'}
                                </p>
                            </div>
                        </div>

                        {/* Live Status Chips Card */}
                        <div className="rounded-[26px] border border-[#e4e4e7] bg-[#fafafa] p-6 flex-1 flex items-center justify-between gap-4">
                            <div>
                                <h3 className="font-display font-bold text-[20px] text-[#09090b]">
                                    {lang === 'tr' ? 'Anlık durum güncellemeleri' : 'Real-time progress states'}
                                </h3>
                                <div className="mt-3 flex flex-wrap gap-1.5">
                                    {[
                                        { t: lang === 'tr' ? 'Teklif Alındı' : 'Offer', c: 'bg-emerald-100 text-emerald-800' },
                                        { t: lang === 'tr' ? 'Teknik Mülakat' : 'Tech Round', c: 'bg-violet-100 text-violet-800' },
                                        { t: lang === 'tr' ? 'Vaka / Ödev' : 'Case Study', c: 'bg-amber-100 text-amber-800' },
                                        { t: lang === 'tr' ? 'Süreçte' : 'In Progress', c: 'bg-sky-100 text-sky-800' },
                                    ].map(chip => (
                                        <span key={chip.t} className={`rounded-full px-2.5 py-1 text-[11.5px] font-semibold ${chip.c}`}>
                                            {chip.t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="shrink-0 hidden sm:block">
                                <MintMascot size={78} mood="wave" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bento Row (1/2 + 1/2) */}
                <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="rounded-[26px] border border-[#e4e4e7] bg-[#fafafa] p-6 sm:p-8">
                        <h3 className="font-display font-bold text-[21px] text-[#09090b]">
                            {lang === 'tr' ? 'Gelişmiş filtreleme ve etiketler' : 'Fast filtering & custom tags'}
                        </h3>
                        <p className="mt-1.5 text-[14.5px] text-[#71717a]">
                            {lang === 'tr'
                                ? 'Şirket, pozisyon, öncelik, çalışma tipi ve etiketlerle aradığın başvuruyu anında bul.'
                                : 'Find any role instantly across company, status, work style, priority, and custom tags.'}
                        </p>
                        <div className="mt-5 rounded-2xl border border-[#e4e4e7] bg-white p-3.5 flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#fafafa] border border-[#e4e4e7] px-3 py-1.5 text-[12px] text-[#71717a]">
                                <Search className="w-3.5 h-3.5" />
                                {lang === 'tr' ? 'Frontend · Uzaktan' : 'Frontend · Remote'}
                            </span>
                            {['#react', '#typescript', '#remote', '#yüksek'].map(tag => (
                                <span key={tag} className="rounded-full bg-[#009f93]/10 text-[#009f93] px-2.5 py-1 text-[11.5px] font-semibold">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-[26px] border border-[#e4e4e7] bg-[#fafafa] p-6 sm:p-8">
                        <h3 className="font-display font-bold text-[21px] text-[#09090b]">
                            {lang === 'tr' ? 'Firebase bulut senkronizasyonu' : 'Instant Firebase cloud sync'}
                        </h3>
                        <p className="mt-1.5 text-[14.5px] text-[#71717a]">
                            {lang === 'tr'
                                ? 'Google veya e-posta hesabınla giriş yap; başvuruların ve CV analizin tüm cihazlarında güncel kalsın.'
                                : 'Sign in with Google or email so your applications and CV audit stay synced on every device.'}
                        </p>
                        <div className="mt-5 rounded-2xl border border-[#e4e4e7] bg-white p-3.5 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2.5">
                                <div className="w-9 h-9 rounded-xl bg-[#009f93]/10 flex items-center justify-center">
                                    <Cloud className="w-4 h-4 text-[#009f93]" />
                                </div>
                                <div>
                                    <div className="text-[13px] font-semibold text-[#09090b]">Firestore Sync</div>
                                    <div className="text-[11.5px] text-[#71717a]">
                                        {lang === 'tr' ? 'Hesabına özel izole kayıt' : 'Private per-user storage'}
                                    </div>
                                </div>
                            </div>
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11.5px] font-semibold text-emerald-700">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                {lang === 'tr' ? 'Eşitlendi' : 'Synced'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
