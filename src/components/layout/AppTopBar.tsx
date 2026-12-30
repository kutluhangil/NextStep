import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Plus, X } from 'lucide-react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { useLanguage } from '../../lib/i18n';
import { useDark } from '../../hooks/useDark';
import { logoutUser } from '../../lib/authService';

const ITEM = 'flex min-h-10 w-full cursor-pointer items-center rounded-md px-3 text-left text-[14px] hover:bg-ns-surface';

export function AppTopBar({ demo = false }: { demo?: boolean }) {
    const user = useAppStore(s => s.user);
    const setTheme = useAppStore(s => s.setTheme);
    const logout = useAppStore(s => s.logout);
    const { lang, setLang, t } = useLanguage();
    const isDark = useDark();
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const tr = lang === 'tr';

    const [accountOpen, setAccountOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const account = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const close = (e: PointerEvent) => { if (!account.current?.contains(e.target as Node)) setAccountOpen(false); };
        document.addEventListener('pointerdown', close);
        return () => document.removeEventListener('pointerdown', close);
    }, []);
    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [mobileOpen]);
    useEffect(() => {
        const wide = matchMedia('(min-width: 951px)');
        const reset = () => { if (wide.matches) setMobileOpen(false); };
        wide.addEventListener('change', reset);
        return () => wide.removeEventListener('change', reset);
    }, []);

    const closeMenus = () => { setAccountOpen(false); setMobileOpen(false); };
    const handleLogout = async () => {
        closeMenus();
        await logoutUser();
        logout();
        navigate('/', { replace: true });
    };

    const pages = [
        { to: '/dashboard', label: t('nav.dashboard') },
        { to: '/applications', label: t('nav.applications') },
        { to: '/analytics', label: t('nav.analytics') },
        { to: '/cv', label: t('nav.cv') },
    ];
    const isCurrent = (to: string) => pathname === to || (to === '/applications' && pathname.startsWith('/edit'));
    const settings = [
        { label: isDark ? (tr ? 'Açık tema' : 'Light theme') : (tr ? 'Koyu tema' : 'Dark theme'), run: () => setTheme(isDark ? 'light' : 'dark') },
        { label: tr ? 'English' : 'Türkçe', run: () => setLang(tr ? 'en' : 'tr') },
        // The demo runs in a frame, so signing up opens in the page around it.
        demo
            ? { label: tr ? 'Hesap oluştur' : 'Create an account', run: () => { window.top!.location.href = '/register'; } }
            : { label: tr ? 'Çıkış yap' : 'Sign out', run: () => void handleLogout() },
    ];

    return (
        <header
            className={`sticky top-0 z-40 w-full backdrop-blur-md ${mobileOpen ? 'bg-ns-bg' : 'bg-ns-bg/90'}`}
            onKeyDown={e => { if (e.key === 'Escape') closeMenus(); }}
        >
            <div className="mx-auto flex h-[52px] max-w-[1496px] items-center gap-5 px-6 min-[951px]:px-8">
                <Link to="/dashboard" onClick={closeMenus} className="shrink-0 text-[19px] font-semibold leading-none tracking-[-0.045em]">NextStep</Link>

                <nav aria-label={tr ? 'Uygulama menüsü' : 'App navigation'} className="hidden flex-1 items-center gap-2 min-[951px]:flex">
                    {pages.map(page => (
                        <NavLink
                            key={page.to}
                            to={page.to}
                            aria-current={isCurrent(page.to) ? 'page' : undefined}
                            className={`inline-flex min-h-9 items-center rounded-md px-3 text-[14px] transition-colors ${isCurrent(page.to) ? 'bg-ns-surface-2' : 'text-ns-muted hover:bg-ns-surface hover:text-ns-ink'}`}
                        >
                            {page.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="ml-auto flex items-center gap-2">
                    <div ref={account} className="relative hidden min-[951px]:block">
                        <button
                            type="button"
                            aria-expanded={accountOpen}
                            aria-haspopup="true"
                            onClick={() => setAccountOpen(!accountOpen)}
                            className="inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-md px-3 text-[14px] hover:bg-ns-surface"
                        >
                            <span className="max-w-[140px] truncate">{user?.name?.split(' ')[0] || (tr ? 'Hesap' : 'Account')}</span>
                            <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${accountOpen ? 'rotate-180' : ''}`} strokeWidth={1.6} />
                        </button>
                        {accountOpen && (
                            <div className="absolute right-0 top-[calc(100%+3px)] min-w-[240px] rounded-[10px] bg-ns-bg p-1 shadow-[0_0_0_1px_var(--ns-border),0_8px_16px_#00000014]">
                                {!demo && <Link to="/settings" onClick={closeMenus} className={ITEM}>{t('nav.settings')}</Link>}
                                {settings.map(item => <button type="button" key={item.label} onClick={() => { closeMenus(); item.run(); }} className={ITEM}>{item.label}</button>)}
                            </div>
                        )}
                    </div>
                    <Link to="/add" onClick={closeMenus} className="ns-btn-primary inline-flex h-9 items-center gap-1.5 pl-3 pr-4 text-[14px]">
                        <Plus className="h-4 w-4" strokeWidth={1.8} />
                        {tr ? 'Yeni başvuru' : 'New application'}
                    </Link>
                    <button
                        type="button"
                        aria-label={mobileOpen ? (tr ? 'Menüyü kapat' : 'Close menu') : (tr ? 'Menüyü aç' : 'Open menu')}
                        aria-expanded={mobileOpen}
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="-mr-3 grid h-11 w-11 cursor-pointer place-items-center min-[951px]:hidden"
                    >
                        {mobileOpen ? <X className="h-[22px] w-[22px]" strokeWidth={1.6} /> : <Menu className="h-[22px] w-[22px]" strokeWidth={1.6} />}
                    </button>
                </div>
            </div>

            {mobileOpen && (
                <nav aria-label={tr ? 'Mobil menü' : 'Mobile navigation'} className="absolute left-0 top-[52px] h-[calc(100svh-52px)] w-full overflow-y-auto bg-ns-bg px-6 py-8 min-[951px]:hidden">
                    {(demo ? pages : [...pages, { to: '/settings', label: t('nav.settings') }]).map(page => (
                        <Link key={page.to} to={page.to} onClick={closeMenus} aria-current={isCurrent(page.to) ? 'page' : undefined} className="flex min-h-[54px] items-center border-b border-ns-border">{page.label}</Link>
                    ))}
                    {settings.map(item => (
                        <button type="button" key={item.label} onClick={item.run} className="flex min-h-[54px] w-full cursor-pointer items-center border-b border-ns-border text-left text-ns-muted">{item.label}</button>
                    ))}
                </nav>
            )}
        </header>
    );
}
