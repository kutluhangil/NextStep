import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Columns3, FileSpreadsheet, Languages, Menu as MenuIcon, ScanSearch, Search, X, Zap } from 'lucide-react';
import { BrandMark } from '../../components/common/BrandMark';
import { useLanguage } from '../../lib/i18n';
import { useAppStore } from '../../store/useAppStore';
import { useCopy } from '../shared/playback';
import { HeroCrew } from './HeroCrew';
import { MegaMenu } from './MegaMenu';
import { buildMenus } from './menus';
import { SearchPalette } from './SearchPalette';
import './style.css';
import './overrides.css';

interface Props {
    searchOpen: boolean;
    setSearchOpen: (open: boolean) => void;
    onAbout: () => void;
}

export default function NavigationAndHero({ searchOpen, setSearchOpen, onAbout }: Props) {
    const c = useCopy();
    const { lang, setLang } = useLanguage();
    const isAuthenticated = useAppStore(s => s.isAuthenticated);
    const [menu, setMenu] = useState<string | null>(null);
    const [languageOpen, setLanguageOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const leaveTimer = useRef(0);

    const menus = buildMenus(c);
    const closeAll = () => {
        setMenu(null);
        setLanguageOpen(false);
        setMobileOpen(false);
    };
    const open = (id: string) => {
        window.clearTimeout(leaveTimer.current);
        setMenu(id);
        setLanguageOpen(false);
    };

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setMenu(null);
                setLanguageOpen(false);
                setMobileOpen(false);
                setSearchOpen(false);
            }
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setMenu(null);
                setSearchOpen(!searchOpen);
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [searchOpen, setSearchOpen]);
    useEffect(() => () => window.clearTimeout(leaveTimer.current), []);

    const features = [
        { icon: Zap, color: '#ffbf00', title: c('Hızlı kayıt', 'Quick to log'), text: c('şirket ve pozisyon yeter', 'company and role is enough') },
        { icon: Columns3, color: '#ff8eed', title: c('10 aşama', '10 stages'), text: c('liste ve Kanban bir arada', 'list and Kanban together') },
        { icon: ScanSearch, color: '#00ddb3', title: c('ATS puanı', 'ATS score'), text: c('PDF CV için 5 eksende', 'five axes for your PDF CV') },
        { icon: FileSpreadsheet, color: '#3a86ff', title: c('Verin senin', 'Your data'), text: c('Excel, PDF ve JSON çıktı', 'Excel, PDF and JSON export') },
    ];

    return (
        <div>
            <header className="header">
                <Link className="brand" to="/" aria-label="NextStep"><BrandMark size={32} /></Link>
                <nav
                    aria-label={c('Ana menü', 'Main')}
                    onMouseEnter={() => window.clearTimeout(leaveTimer.current)}
                    onMouseLeave={() => { leaveTimer.current = window.setTimeout(() => setMenu(null), 180); }}
                >
                    <div className="nav-items">
                        {menus.map(m => (
                            <button
                                key={m.id}
                                aria-expanded={menu === m.id}
                                className={menu === m.id ? 'active' : ''}
                                onMouseEnter={() => open(m.id)}
                                onClick={() => open(m.id)}
                            >
                                {m.label}
                                <ChevronDown className="chevron" />
                            </button>
                        ))}
                        <a href="#scenarios" onMouseEnter={() => setMenu(null)}>{c('Kimler için', 'Who it is for')}</a>
                        <button onMouseEnter={() => setMenu(null)} onClick={onAbout}>{c('Hakkında', 'About')}</button>
                    </div>
                    {!mobileOpen && menu && <MegaMenu menu={menus.find(m => m.id === menu)!} close={closeAll} />}
                </nav>
                <div className="header-right">
                    <button className="search-trigger" onClick={() => { closeAll(); setSearchOpen(true); }}>
                        <Search size={16} />
                        <span>{c('Özellik ara', 'Search features')}</span>
                        <kbd>⌘K</kbd>
                    </button>
                    <div className="languages">
                        <button className="outline language" aria-expanded={languageOpen} aria-label={c('Dil', 'Language')} onClick={() => { setMenu(null); setLanguageOpen(!languageOpen); }}>
                            <Languages size={16} />
                            {lang === 'tr' ? 'Tr' : 'En'}
                            <ChevronDown className="chevron" />
                        </button>
                        {languageOpen && (
                            <>
                                <div className="outside" onClick={() => setLanguageOpen(false)} />
                                <div className="language-menu">
                                    {(['tr', 'en'] as const).map(l => (
                                        <button key={l} lang={l} onClick={() => { setLang(l); setLanguageOpen(false); }}>
                                            {l === 'tr' ? 'Türkçe' : 'English'}
                                        </button>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                    {isAuthenticated ? (
                        <Link className="primary signup" to="/dashboard">{c('Panele git', 'Open dashboard')}</Link>
                    ) : (
                        <>
                            <Link className="outline login" to="/login">{c('Giriş yap', 'Log in')}</Link>
                            <Link className="primary signup" to="/register">{c('Kayıt ol', 'Sign up')}</Link>
                        </>
                    )}
                    <button className="mobile-toggle outline" aria-label={c('Menüyü aç', 'Toggle navigation')} aria-expanded={mobileOpen} onClick={() => { setMenu(null); setMobileOpen(!mobileOpen); }}>
                        {mobileOpen ? <X size={18} /> : <MenuIcon size={18} />}
                    </button>
                </div>
            </header>

            {mobileOpen && (
                <div className="mobile-nav">
                    {menus.map(m => (
                        <div key={m.id}>
                            <button aria-expanded={menu === m.id} onClick={() => setMenu(menu === m.id ? null : m.id)}>
                                {m.label}
                                <ChevronDown className="chevron" />
                            </button>
                            {menu === m.id && <MegaMenu menu={m} close={closeAll} />}
                        </div>
                    ))}
                    <button onClick={() => { closeAll(); onAbout(); }}>{c('Hakkında', 'About')}</button>
                    <button onClick={() => { setLang(lang === 'tr' ? 'en' : 'tr'); closeAll(); }}>{lang === 'tr' ? 'English' : 'Türkçe'}</button>
                    {!isAuthenticated && <Link to="/login">{c('Giriş yap', 'Log in')}</Link>}
                </div>
            )}

            <main className="hero">
                <div className="hero-row">
                    <div className="hero-copy">
                        <h1>{c('Her başvuru seni işe yaklaştırır!', 'Every application is one step closer!')}</h1>
                        <p>{c('Başvurularını, mülakat tarihlerini ve CV sürümlerini tek yerde topla. Hangi şirkette kaldığını hep bil.', 'Keep applications, interview dates and CV versions in one place. Always know where you stand.')}</p>
                        <div className="cta">
                            <Link className="primary" to={isAuthenticated ? '/dashboard' : '/register'}>{isAuthenticated ? c('Panele git', 'Open dashboard') : c('Ücretsiz başla', 'Get started for free')}</Link>
                            <a className="outline" href="#tools">{c('Nasıl çalışır?', 'See how it works')}</a>
                        </div>
                    </div>
                    <HeroCrew />
                </div>
                <div className="features">
                    {features.map(({ icon: Icon, color, title, text }) => (
                        <div key={title} className="feature">
                            <span className="feature-icon" style={{ background: color }}><Icon size={24} /></span>
                            <span>
                                <h2>{title}</h2>
                                <p>{text}</p>
                            </span>
                        </div>
                    ))}
                </div>
            </main>
            {searchOpen && <SearchPalette close={() => setSearchOpen(false)} />}
        </div>
    );
}
