import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Zap, Columns3, FileCheck2, CloudDownload, Globe } from 'lucide-react';
import { BrandMark } from '../common/BrandMark';
import { CrewHeroCluster } from '../mascots';
import { useAppStore } from '../../store/useAppStore';
import { useLanguage } from '../../lib/i18n';

interface HeroSectionProps {
    onAboutClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onAboutClick }) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const isAuthenticated = useAppStore(s => s.isAuthenticated);
    const navigate = useNavigate();
    const { lang, setLang } = useLanguage();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const navLinks = lang === 'tr'
        ? [
              { label: 'Özellikler', href: '#workflow' },
              { label: 'Akış', href: '#bento' },
              { label: 'ATS Motoru', href: '#ats' },
              { label: 'Senaryolar', href: '#scenarios' },
          ]
        : [
              { label: 'Features', href: '#workflow' },
              { label: 'Workflow', href: '#bento' },
              { label: 'ATS Engine', href: '#ats' },
              { label: 'Stories', href: '#scenarios' },
          ];

    const featureStrips = lang === 'tr'
        ? [
              {
                  icon: Zap,
                  bg: 'bg-[#FFF5CC]',
                  iconColor: 'text-[#B45309]',
                  title: 'Hızlı Kayıt',
                  sub: 'Saniyeler içinde başvuru ekle',
              },
              {
                  icon: Columns3,
                  bg: 'bg-[#FFE4F6]',
                  iconColor: 'text-[#BE185D]',
                  title: '10 Aşamalı Akış',
                  sub: 'Liste ve Kanban tek yerde',
              },
              {
                  icon: FileCheck2,
                  bg: 'bg-[#CCFBF1]',
                  iconColor: 'text-[#0F766E]',
                  title: 'Yerel ATS Puanı',
                  sub: 'Tarayıcıda gizli PDF analizi',
              },
              {
                  icon: CloudDownload,
                  bg: 'bg-[#DBEAFE]',
                  iconColor: 'text-[#1D4ED8]',
                  title: 'Bulut & Dışa Aktar',
                  sub: 'Excel, PDF ve JSON yedek',
              },
          ]
        : [
              {
                  icon: Zap,
                  bg: 'bg-[#FFF5CC]',
                  iconColor: 'text-[#B45309]',
                  title: 'Instant Logging',
                  sub: 'Save new roles in seconds',
              },
              {
                  icon: Columns3,
                  bg: 'bg-[#FFE4F6]',
                  iconColor: 'text-[#BE185D]',
                  title: '10-Stage Flow',
                  sub: 'List and Kanban side by side',
              },
              {
                  icon: FileCheck2,
                  bg: 'bg-[#CCFBF1]',
                  iconColor: 'text-[#0F766E]',
                  title: 'Local ATS Score',
                  sub: 'Private in-browser PDF audit',
              },
              {
                  icon: CloudDownload,
                  bg: 'bg-[#DBEAFE]',
                  iconColor: 'text-[#1D4ED8]',
                  title: 'Cloud & Export',
                  sub: 'Excel, PDF and JSON backups',
              },
          ];

    return (
        <section className="relative bg-white text-[#09090b] overflow-x-clip">
            {/* ── Top Navigation (LottieFiles crisp bar) ─────────── */}
            <header
                className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
                    scrolled
                        ? 'bg-white/92 backdrop-blur-md border-b border-[#e4e4e7] py-3'
                        : 'bg-white/80 backdrop-blur-sm py-4'
                }`}
            >
                <div className="mx-auto max-w-[1240px] px-5 sm:px-8 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-8">
                        <Link to="/" className="shrink-0">
                            <BrandMark size={30} />
                        </Link>
                        <nav className="hidden lg:flex items-center gap-6">
                            {navLinks.map(item => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className="text-[14px] font-medium text-[#52525b] hover:text-[#09090b] transition-colors"
                                >
                                    {item.label}
                                </a>
                            ))}
                            <button
                                type="button"
                                onClick={onAboutClick}
                                className="text-[14px] font-medium text-[#52525b] hover:text-[#09090b] transition-colors cursor-pointer"
                            >
                                {lang === 'tr' ? 'Hakkında' : 'About'}
                            </button>
                        </nav>
                    </div>

                    <div className="hidden md:flex items-center gap-2.5">
                        <button
                            type="button"
                            onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
                            className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#e4e4e7] bg-[#fafafa] px-3 py-2 text-[13px] font-semibold text-[#18181b] hover:bg-[#f4f4f5] transition-colors cursor-pointer"
                            title={lang === 'tr' ? 'Switch to English' : "Türkçe'ye geç"}
                        >
                            <Globe className="w-3.5 h-3.5 text-[#71717a]" />
                            <span>{lang === 'tr' ? 'TR' : 'EN'}</span>
                        </button>

                        {isAuthenticated ? (
                            <button
                                type="button"
                                onClick={() => navigate('/dashboard')}
                                className="ns-btn-teal px-4 py-2 text-[14px] cursor-pointer"
                            >
                                {lang === 'tr' ? 'Panele Git' : 'Open Dashboard'}
                            </button>
                        ) : (
                            <>
                                <button
                                    type="button"
                                    onClick={() => navigate('/login')}
                                    className="ns-btn-outline px-4 py-2 text-[14px] cursor-pointer"
                                >
                                    {lang === 'tr' ? 'Giriş Yap' : 'Log in'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => navigate('/register')}
                                    className="ns-btn-teal px-4 py-2 text-[14px] cursor-pointer"
                                >
                                    {lang === 'tr' ? 'Ücretsiz Başla' : 'Sign up'}
                                </button>
                            </>
                        )}
                    </div>

                    <div className="flex md:hidden items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
                            className="rounded-lg border border-[#e4e4e7] px-2.5 py-2 text-xs font-bold text-[#18181b]"
                        >
                            {lang === 'tr' ? 'TR' : 'EN'}
                        </button>
                        <button
                            type="button"
                            onClick={() => setMobileOpen(true)}
                            aria-label="Menu"
                            className="p-2 rounded-lg border border-[#e4e4e7] text-[#09090b]"
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileOpen(false)}
                            className="fixed inset-0 z-50 bg-black/25 backdrop-blur-xs md:hidden"
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                            className="fixed inset-y-0 right-0 z-50 w-[min(300px,85vw)] bg-white border-l border-[#e4e4e7] p-6 flex flex-col justify-between md:hidden shadow-2xl"
                        >
                            <div>
                                <div className="flex items-center justify-between pb-5 border-b border-[#f4f4f5]">
                                    <BrandMark size={28} />
                                    <button
                                        type="button"
                                        onClick={() => setMobileOpen(false)}
                                        className="p-2 rounded-lg bg-[#f4f4f5] text-[#09090b]"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                                <div className="flex flex-col gap-1 mt-4">
                                    {navLinks.map(item => (
                                        <a
                                            key={item.href}
                                            href={item.href}
                                            onClick={() => setMobileOpen(false)}
                                            className="py-3 text-[16px] font-medium text-[#18181b] border-b border-[#f4f4f5]"
                                        >
                                            {item.label}
                                        </a>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMobileOpen(false);
                                            onAboutClick();
                                        }}
                                        className="py-3 text-left text-[16px] font-medium text-[#18181b]"
                                    >
                                        {lang === 'tr' ? 'Hakkında' : 'About'}
                                    </button>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2.5">
                                {isAuthenticated ? (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMobileOpen(false);
                                            navigate('/dashboard');
                                        }}
                                        className="ns-btn-teal w-full py-3.5 text-[15px]"
                                    >
                                        {lang === 'tr' ? 'Panele Git' : 'Open Dashboard'}
                                    </button>
                                ) : (
                                    <>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setMobileOpen(false);
                                                navigate('/login');
                                            }}
                                            className="ns-btn-outline w-full py-3 text-[15px]"
                                        >
                                            {lang === 'tr' ? 'Giriş Yap' : 'Log in'}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setMobileOpen(false);
                                                navigate('/register');
                                            }}
                                            className="ns-btn-teal w-full py-3.5 text-[15px]"
                                        >
                                            {lang === 'tr' ? 'Ücretsiz Başla' : 'Get started free'}
                                        </button>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* ── Hero Main Grid ─────────────────────────────────── */}
            <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-28 sm:pt-32 pb-12 sm:pb-16">
                <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] items-center gap-10 lg:gap-8">
                    {/* Left Copy */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45 }}
                            className="inline-flex items-center gap-2 rounded-full border border-[#e4e4e7] bg-[#fafafa] px-3.5 py-1.5 text-[12px] font-semibold text-[#52525b] mb-6"
                        >
                            <span className="w-2 h-2 rounded-full bg-[#009f93]" />
                            <span>
                                {lang === 'tr'
                                    ? 'Başvuru Takibi · Kanban · Yerel ATS Skoru'
                                    : 'Job Tracking · Kanban · Local ATS Score'}
                            </span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                            className="font-display font-bold tracking-[-0.045em] text-[#09090b] leading-[1.02]"
                            style={{ fontSize: 'clamp(42px, 5.8vw, 76px)' }}
                        >
                            {lang === 'tr' ? (
                                <>
                                    Kariyer adımların
                                    <br />
                                    <span className="text-[#09090b]">hareketle </span>
                                    <span className="text-[#009f93]">canlanır!</span>
                                </>
                            ) : (
                                <>
                                    Great careers
                                    <br />
                                    come alive with{' '}
                                    <span className="text-[#009f93]">clarity!</span>
                                </>
                            )}
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.12 }}
                            className="mt-6 text-[17px] sm:text-[19px] leading-[1.58] text-[#52525b] max-w-[520px]"
                        >
                            {lang === 'tr'
                                ? 'Dağınık tabloları geride bırakın. Her şirketi, mülakat turunu, takip hatırlatmasını ve PDF CV ATS skorunu tek canlı panelde yönetin.'
                                : 'Leave messy spreadsheets behind. Organize every company, interview round, follow-up reminder, and PDF CV ATS score in one lively workspace.'}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.18 }}
                            className="mt-8 flex flex-wrap items-center gap-3"
                        >
                            <button
                                type="button"
                                onClick={() => navigate(isAuthenticated ? '/dashboard' : '/register')}
                                className="ns-btn-teal px-6 py-3.5 text-[15px] cursor-pointer"
                            >
                                {isAuthenticated
                                    ? lang === 'tr'
                                        ? 'Panelime Git'
                                        : 'Go to Dashboard'
                                    : lang === 'tr'
                                      ? 'Ücretsiz başla'
                                      : 'Get started for free'}
                            </button>
                            <a
                                href="#workflow"
                                className="ns-btn-outline px-6 py-3.5 text-[15px]"
                            >
                                {lang === 'tr' ? 'Özellikleri keşfet' : 'Explore workflow'}
                            </a>
                        </motion.div>
                    </div>

                    {/* Right Interactive Mascot Cluster (LottieFiles Hero Signature) */}
                    <div className="flex flex-col items-center justify-center">
                        <CrewHeroCluster />
                        <p className="mt-1 text-[12px] font-medium text-[#a1a1aa]">
                            {lang === 'tr'
                                ? 'Karakterlerin üzerine tıkla — giriş yapınca panelde seninle yürüyecekler!'
                                : 'Click any character — they walk with you inside your workspace!'}
                        </p>
                    </div>
                </div>

                {/* ── 4 Feature Pill Cards (LottieFiles Bottom Hero Strip) ── */}
                <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {featureStrips.map((f, i) => {
                        const Icon = f.icon;
                        return (
                            <motion.div
                                key={f.title}
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: 0.24 + i * 0.06 }}
                                className="flex items-center gap-3.5 rounded-2xl border border-[#f4f4f5] bg-[#fafafa] px-4 py-4 hover:border-[#e4e4e7] hover:bg-white transition-all"
                            >
                                <div className={`w-11 h-11 rounded-xl ${f.bg} flex items-center justify-center shrink-0`}>
                                    <Icon className={`w-5 h-5 ${f.iconColor}`} strokeWidth={2.2} />
                                </div>
                                <div className="min-w-0">
                                    <div className="font-display font-bold text-[15px] text-[#09090b] leading-tight">
                                        {f.title}
                                    </div>
                                    <div className="text-[13px] text-[#71717a] mt-0.5 truncate">{f.sub}</div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
