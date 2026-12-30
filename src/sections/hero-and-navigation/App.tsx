import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { useLanguage } from '../../lib/i18n';
import { useCopy } from '../shared/hooks';
import { GITHUB_URL } from '../shared/links';
import './style.css';

interface MenuItem { label: string; to: string }

function MenuLinks({ items, onPick }: { items: MenuItem[]; onPick: () => void }) {
    return items.map(({ label, to }) => to.startsWith('#')
        ? <a key={to} href={to} onClick={onPick}>{label}</a>
        : <Link key={to} to={to} onClick={onPick}>{label}</Link>);
}

function Dropdown({ label, kind, items }: { label: string; kind: 'products' | 'intro'; items: MenuItem[] }) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const close = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
        document.addEventListener('pointerdown', close);
        return () => document.removeEventListener('pointerdown', close);
    }, []);

    return (
        <div
            ref={ref}
            className={`dropdown ${kind} ${open ? 'open' : ''}`}
            onKeyDown={e => { if (e.key === 'Escape') { setOpen(false); ref.current?.querySelector('button')?.focus(); } }}
            onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
        >
            <button
                type="button"
                className="trigger"
                aria-expanded={open}
                aria-haspopup="true"
                onClick={e => { if (e.detail === 0 || matchMedia('(hover: none)').matches) setOpen(!open); }}
            >
                {label}<ChevronDown className="chevron" strokeWidth={1.6} />
            </button>
            <div className="dropdown-panel"><MenuLinks items={items} onPick={() => setOpen(false)} /></div>
        </div>
    );
}

export default function HeroAndNavigation({ onAbout }: { onAbout: () => void }) {
    const c = useCopy();
    const { lang, setLang } = useLanguage();
    const signedIn = useAppStore(s => s.isAuthenticated);
    const [mobile, setMobile] = useState(false);
    const [productsOpen, setProductsOpen] = useState(false);

    useEffect(() => {
        document.body.style.overflow = mobile ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [mobile]);
    useEffect(() => {
        const reset = () => { if (innerWidth > 950) setMobile(false); };
        addEventListener('resize', reset);
        return () => removeEventListener('resize', reset);
    }, []);

    const products = [
        { label: c('Başvuru takibi', 'Application tracking'), to: '#tracking' },
        { label: c('CV ve ATS puanı', 'CV and ATS score'), to: '#cv' },
    ];
    const start = signedIn
        ? [
            { label: c('Panele git', 'Go to dashboard'), to: '/dashboard' },
            { label: c('Yeni başvuru', 'New application'), to: '/add' },
        ]
        : [
            { label: c('Hesap oluştur', 'Create an account'), to: '/register' },
            { label: c('Giriş yap', 'Sign in'), to: '/login' },
        ];
    const closeMobile = () => setMobile(false);
    const switchLang = () => setLang(lang === 'tr' ? 'en' : 'tr');
    const langLabel = lang === 'tr' ? 'English' : 'Türkçe';

    return (
        <>
            <header className={`site-header ${mobile ? 'mobile-open' : ''}`} onKeyDown={e => { if (e.key === 'Escape') setMobile(false); }}>
                <div className="header-inner">
                    <a className="wordmark" href="#top">NextStep</a>
                    <nav aria-label={c('Ana menü', 'Main navigation')}>
                        <Dropdown kind="products" label={c('Ürün', 'Product')} items={products} />
                        <button type="button" onClick={onAbout}>{c('Hakkımda', 'About')}</button>
                        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
                        <button type="button" lang={lang === 'tr' ? 'en' : 'tr'} onClick={switchLang}>{langLabel}</button>
                    </nav>
                    <Dropdown kind="intro" label={signedIn ? c('Hesabım', 'My account') : c('Başla', 'Get started')} items={start} />
                    <button
                        type="button"
                        className={`mobile-toggle ${mobile ? 'active' : ''}`}
                        aria-label={mobile ? c('Menüyü kapat', 'Close menu') : c('Menüyü aç', 'Open menu')}
                        aria-expanded={mobile}
                        onClick={() => setMobile(!mobile)}
                    >
                        <Menu className="menu-icon" strokeWidth={1.6} />
                        <X className="close-icon" strokeWidth={1.6} />
                    </button>
                </div>
                <nav className="mobile-navigation" aria-label={c('Mobil menü', 'Mobile navigation')} hidden={!mobile}>
                    <div className="mobile-item">
                        <button type="button" className={productsOpen ? 'expanded' : ''} aria-expanded={productsOpen} onClick={() => setProductsOpen(!productsOpen)}>
                            {c('Ürün', 'Product')}<ChevronDown className="chevron" strokeWidth={1.4} />
                        </button>
                        {productsOpen && <div className="mobile-products"><MenuLinks items={products} onPick={closeMobile} /></div>}
                    </div>
                    <div className="mobile-item"><button type="button" onClick={() => { closeMobile(); onAbout(); }}>{c('Hakkımda', 'About')}</button></div>
                    <a className="mobile-item" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
                    <div className="mobile-item"><button type="button" lang={lang === 'tr' ? 'en' : 'tr'} onClick={switchLang}>{langLabel}</button></div>
                </nav>
            </header>
            <section className="hero" id="top">
                <div className="hero-inner">
                    <h1>{c('İş araman tek yerde', 'Your job search, in one place')}</h1>
                    <p>{c('Başvurularını, mülakatlarını ve CV’ni aynı listede tut, sıradaki adımı kaçırma.', 'Keep applications, interviews and CVs in one list, and never miss the next step.')}</p>
                </div>
            </section>
        </>
    );
}
