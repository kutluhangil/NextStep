import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    FileSpreadsheet,
    FileText,
    Braces,
    Bell,
    Columns3,
    BarChart3,
    Cloud,
    Globe,
    Moon,
    Calendar,
    Shield,
    Tags,
} from 'lucide-react';
import { useLanguage } from '../../lib/i18n';

const FLOATING_BADGES = [
    { icon: FileSpreadsheet, label: 'Excel', bg: 'bg-emerald-50 text-emerald-700 border-emerald-200/70', pos: 'top-4 left-[8%]', delay: '0s' },
    { icon: FileText, label: 'PDF', bg: 'bg-rose-50 text-rose-700 border-rose-200/70', pos: 'top-2 left-[24%]', delay: '0.6s' },
    { icon: Columns3, label: 'Kanban', bg: 'bg-violet-50 text-violet-700 border-violet-200/70', pos: 'top-14 left-[40%]', delay: '1.1s' },
    { icon: Cloud, label: 'Firebase', bg: 'bg-amber-50 text-amber-700 border-amber-200/70', pos: 'top-4 right-[30%]', delay: '0.3s' },
    { icon: BarChart3, label: 'Analytics', bg: 'bg-sky-50 text-sky-700 border-sky-200/70', pos: 'top-6 right-[10%]', delay: '0.9s' },
    { icon: Bell, label: 'Alerts', bg: 'bg-orange-50 text-orange-700 border-orange-200/70', pos: 'top-[46%] left-[4%]', delay: '1.4s' },
    { icon: Shield, label: 'Local ATS', bg: 'bg-teal-50 text-teal-700 border-teal-200/70', pos: 'top-[44%] right-[5%]', delay: '0.5s' },
    { icon: Braces, label: 'JSON', bg: 'bg-indigo-50 text-indigo-700 border-indigo-200/70', pos: 'bottom-6 left-[12%]', delay: '0.8s' },
    { icon: Calendar, label: 'Schedule', bg: 'bg-pink-50 text-pink-700 border-pink-200/70', pos: 'bottom-10 left-[29%]', delay: '1.3s' },
    { icon: Globe, label: 'TR / EN', bg: 'bg-cyan-50 text-cyan-700 border-cyan-200/70', pos: 'bottom-8 right-[28%]', delay: '0.4s' },
    { icon: Moon, label: 'Dark UI', bg: 'bg-zinc-900 text-white border-zinc-800', pos: 'bottom-6 right-[12%]', delay: '1.0s' },
    { icon: Tags, label: 'Tags', bg: 'bg-lime-50 text-lime-700 border-lime-200/70', pos: 'top-[28%] left-[17%]', delay: '1.6s' },
];

export const IntegrationsCloudSection: React.FC = () => {
    const { lang } = useLanguage();
    const navigate = useNavigate();

    return (
        <section className="py-20 sm:py-28 bg-white overflow-hidden">
            <div className="mx-auto max-w-[1160px] px-5 sm:px-8 relative min-h-[380px] sm:min-h-[440px] flex items-center justify-center">
                {/* Floating Icons Around Center (LottieFiles Section 8) */}
                <div className="hidden md:block pointer-events-none absolute inset-0">
                    {FLOATING_BADGES.map(b => {
                        const Icon = b.icon;
                        return (
                            <div
                                key={b.label}
                                className={`absolute ${b.pos} ns-float-slow`}
                                style={{ animationDelay: b.delay }}
                            >
                                <div className={`inline-flex items-center gap-2 rounded-2xl border px-3.5 py-2.5 shadow-sm ${b.bg}`}>
                                    <Icon className="w-4 h-4" />
                                    <span className="text-[12.5px] font-bold">{b.label}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Centered Title + CTA */}
                <div className="relative z-10 text-center max-w-[560px]">
                    <h2
                        className="font-display font-bold tracking-[-0.04em] text-[#09090b] leading-[1.06]"
                        style={{ fontSize: 'clamp(32px, 4.6vw, 54px)' }}
                    >
                        {lang === 'tr'
                            ? 'Tüm kariyer araçlarınla tek tıkla uyumlu'
                            : 'Everything you rely on, wired together in a few clicks'}
                    </h2>
                    <p className="mt-4 text-[16px] text-[#71717a]">
                        {lang === 'tr'
                            ? 'Excel, PDF, JSON, tarayıcı bildirimleri, bulut eşitleme ve yerel ATS tek merkezde.'
                            : 'Built to work smoothly with Excel, PDF, JSON backups, browser alerts, and Firebase sync.'}
                    </p>
                    <button
                        type="button"
                        onClick={() => navigate('/register')}
                        className="mt-7 ns-btn-teal px-6 py-3 text-[14.5px] cursor-pointer"
                    >
                        {lang === 'tr' ? 'Ücretsiz Hesap Oluştur' : 'Create Free Account'}
                    </button>

                    {/* Compact mobile badges row */}
                    <div className="mt-8 flex md:hidden flex-wrap justify-center gap-2">
                        {FLOATING_BADGES.slice(0, 6).map(b => {
                            const Icon = b.icon;
                            return (
                                <span
                                    key={b.label}
                                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold ${b.bg}`}
                                >
                                    <Icon className="w-3.5 h-3.5" />
                                    {b.label}
                                </span>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};
