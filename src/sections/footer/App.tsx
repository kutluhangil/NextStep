import { useState, type FormEvent, type MouseEvent } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { BrandMark } from '../../components/common/BrandMark';
import { useAppStore } from '../../store/useAppStore';
import { useAppLink, useCopy } from '../shared/hooks';
import { GITHUB_URL, LINKEDIN_URL, SUPPORT_EMAIL } from '../shared/links';
import './style.css';

interface FooterLink { label: string; to?: string; onClick?: () => void; menu?: FooterLink[] }

function FooterAction({ link }: { link: FooterLink }) {
    if (link.onClick) return <button type="button" onClick={link.onClick}>{link.label}</button>;
    const to = link.to ?? '/';
    if (to.startsWith('/')) return <Link to={to}>{link.label}</Link>;
    return to.startsWith('http')
        ? <a href={to} target="_blank" rel="noopener noreferrer">{link.label}</a>
        : <a href={to}>{link.label}</a>;
}

function FooterMenu({ link }: { link: FooterLink }) {
    const [open, setOpen] = useState(false);
    // Keeps the panel on screen when the row sits close to the top edge.
    const place = (e: MouseEvent<HTMLLIElement>) => {
        const panel = e.currentTarget.querySelector<HTMLElement>('.menu-panel');
        if (panel) e.currentTarget.style.setProperty('--menu-shift', `${Math.max(0, panel.offsetHeight + 16 - e.currentTarget.getBoundingClientRect().top)}px`);
    };
    return (
        <li className={`has-menu ${open ? 'open' : ''}`} onMouseEnter={place} onKeyDown={e => { if (e.key === 'Escape') setOpen(false); }}>
            <button type="button" className="menu-trigger" aria-expanded={open} onClick={() => setOpen(!open)}>
                {link.label}<ChevronDown width={13} height={13} strokeWidth={1.4} />
            </button>
            <ul className="menu-panel">{link.menu?.map(item => <li key={item.label}><FooterAction link={item} /></li>)}</ul>
        </li>
    );
}

/** Carries the address to the sign-up form, so the field starts an account. */
function StartWithEmail() {
    const c = useCopy();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setError(c('Geçerli bir e-posta yaz.', 'Enter a valid email.'));
            return;
        }
        navigate('/register', { state: { email: email.trim() } });
    };
    return (
        <form className={`start-form ${email ? 'filled' : ''}`} noValidate onSubmit={submit}>
            <label htmlFor="footer-email">{c('E-postanla hesap aç', 'Sign up with your email')}</label>
            <input id="footer-email" type="email" autoComplete="email" placeholder={c('E-posta adresin', 'Your email')} value={email} aria-invalid={Boolean(error)} onChange={e => { setEmail(e.target.value); setError(''); }} />
            <button type="submit" aria-label={c('Devam et', 'Continue')}>→</button>
            {error && <span className="error" role="alert">{error}</span>}
        </form>
    );
}

export default function Footer({ onAbout }: { onAbout: () => void }) {
    const c = useCopy();
    const appLink = useAppLink();
    const signedIn = useAppStore(s => s.isAuthenticated);

    const columns: { title: string; links: FooterLink[] }[] = [
        {
            title: c('Ürün', 'Product'),
            links: [
                {
                    label: c('Başvurular', 'Applications'),
                    menu: [
                        { label: c('Liste ve Kanban', 'List and Kanban'), to: appLink('/applications') },
                        { label: c('Yeni başvuru', 'New application'), to: appLink('/add') },
                        { label: c('Analiz', 'Analytics'), to: appLink('/analytics') },
                    ],
                },
                { label: c('CV ve ATS puanı', 'CV and ATS score'), to: appLink('/cv') },
                { label: c('Verini dışa aktar', 'Export your data'), to: appLink('/settings') },
            ],
        },
        {
            title: c('Hesap', 'Account'),
            links: signedIn
                ? [{ label: c('Panel', 'Dashboard'), to: '/dashboard' }, { label: c('Ayarlar', 'Settings'), to: '/settings' }]
                : [
                    { label: c('Hesap oluştur', 'Create an account'), to: '/register' },
                    { label: c('Giriş yap', 'Sign in'), to: '/login' },
                    { label: c('Şifremi unuttum', 'Forgot password'), to: '/forgot-password' },
                ],
        },
        {
            title: c('Proje', 'Project'),
            links: [
                { label: c('Hakkımda', 'About'), onClick: onAbout },
                {
                    label: c('Açık kaynak', 'Open source'),
                    menu: [
                        { label: c('Kaynak kod', 'Source code'), to: GITHUB_URL },
                        { label: c('Hata bildir', 'Report a bug'), to: `${GITHUB_URL}/issues` },
                    ],
                },
                { label: c('Gizlilik', 'Privacy'), to: '/privacy' },
                { label: c('Destek', 'Support'), to: `mailto:${SUPPORT_EMAIL}` },
            ],
        },
    ];

    return (
        <footer className="site-footer">
            <div className="footer-inner">
                <div className="footer-left">
                    <a className="symbol" href="#top" aria-label={c('Sayfa başına dön', 'Back to top')}><BrandMark size={44} showWordmark={false} /></a>
                    {!signedIn && <StartWithEmail />}
                </div>
                <div className="footer-right">
                    {columns.map(column => (
                        <div className="footer-col" key={column.title}>
                            <p>{column.title}</p>
                            <ul>{column.links.map(link => link.menu ? <FooterMenu key={link.label} link={link} /> : <li key={link.label}><FooterAction link={link} /></li>)}</ul>
                        </div>
                    ))}
                </div>
            </div>
            <div className="footer-bottom">
                <p className="maker">ReBuildReBreak</p>
                <p className="copyright">© NextStep 2026</p>
                <ul className="social">
                    <li><a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a></li>
                    <li><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                    <li><a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></li>
                </ul>
            </div>
        </footer>
    );
}
