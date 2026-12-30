import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Github, Heart, LifeBuoy, Mail } from 'lucide-react';
import { BrandMark } from '../../components/common/BrandMark';
import { useLanguage } from '../../lib/i18n';
import { GITHUB_URL, SUPPORT_EMAIL } from '../shared/links';
import { useCopy, useReducedMotion } from '../shared/playback';
import './style.css';
import './overrides.css';

type Entry = { label: string; href?: string; onClick?: () => void };

/** Swaps between audiences every three seconds with a small slide. */
function RotatingWord({ words }: { words: string[] }) {
    const reduced = useReducedMotion();
    const [index, setIndex] = useState(0);
    const [phase, setPhase] = useState<'idle' | 'exiting' | 'entering'>('idle');

    useEffect(() => {
        if (reduced) return;
        let timer = 0;
        const id = window.setInterval(() => {
            setPhase('exiting');
            timer = window.setTimeout(() => {
                setIndex(i => i + 1);
                setPhase('entering');
                timer = window.setTimeout(() => setPhase('idle'), 300);
            }, 300);
        }, 3000);
        return () => {
            window.clearInterval(id);
            window.clearTimeout(timer);
        };
    }, [reduced]);

    return <span className="country-window"><span className={phase}>{words[index % words.length]}</span></span>;
}

export default function Footer({ onAbout }: { onAbout: () => void }) {
    const c = useCopy();
    const { setLang } = useLanguage();
    const columns: { title: string; items: Entry[] }[] = [
        { title: c('Ürün', 'Product'), items: [
            { label: c('Çalışma alanı', 'Workspace'), href: '#workspace' },
            { label: c('Aşamalar', 'Stages'), href: '#stages' },
            { label: c('CV sürümleri', 'CV versions'), href: '#cv' },
            { label: c('ATS puanı', 'ATS score'), href: '#ats' },
            { label: c('Analiz', 'Analytics'), href: '#metrics' },
        ] },
        { title: c('Araçlar', 'Tools'), items: [
            { label: c('Başvuru listesi', 'Application list'), href: '#tools' },
            { label: c('Kanban panosu', 'Kanban board'), href: '#tools' },
            { label: c('Takip hatırlatma', 'Follow-up reminders'), href: '#tools' },
            { label: c('Excel, PDF, JSON', 'Excel, PDF, JSON'), href: '#workspace' },
        ] },
        { title: c('Kimler için', 'Who it is for'), items: [c('Yeni mezunlar', 'New graduates'), c('Kariyer değiştirenler', 'Career switchers'), c('Uzaktan çalışanlar', 'Remote workers'), c('Stajyer adayları', 'Internship seekers')].map(label => ({ label, href: '#scenarios' })) },
        { title: c('Hesap', 'Account'), items: [
            { label: c('Hesap oluştur', 'Create an account'), href: '/register' },
            { label: c('Giriş yap', 'Log in'), href: '/login' },
            { label: c('Şifre sıfırla', 'Reset password'), href: '/forgot-password' },
        ] },
        { title: c('Proje', 'Project'), items: [
            { label: c('Hakkında', 'About'), onClick: onAbout },
            { label: c('Kaynak kodu', 'Source code'), href: GITHUB_URL },
            { label: c('MIT lisansı', 'MIT license'), href: `${GITHUB_URL}/blob/HEAD/LICENSE` },
            { label: c('Destek', 'Support'), href: `mailto:${SUPPORT_EMAIL}` },
        ] },
        { title: c('Dil', 'Language'), items: [
            { label: 'Türkçe', onClick: () => setLang('tr') },
            { label: 'English', onClick: () => setLang('en') },
        ] },
    ];

    const entry = ({ label, href, onClick }: Entry) => {
        if (!href) return <button onClick={onClick}>{label}</button>;
        if (href.startsWith('/')) return <Link to={href}>{label}</Link>;
        const external = href.startsWith('http');
        return <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>{label}</a>;
    };

    return (
        <footer>
            <div className="footer-inner">
                <div className="apps">
                    <div>
                        <p className="statement">{c('İş aramak düzenli ve sakin olabilir', 'Job hunting can be calm and organized')}</p>
                        <div className="actions">
                            <a className="action" href={GITHUB_URL} target="_blank" rel="noreferrer">
                                <span className="action-base">{c('Açık kaynak', 'Open source')}</span>
                                <span className="action-reveal" aria-hidden="true"><Github className="action-icon" />{c('Koda bak', 'View the code')}</span>
                            </a>
                            <a className="action community" href={`mailto:${SUPPORT_EMAIL}`}>
                                <span className="action-base">{c('Destek', 'Support')}</span>
                                <span className="action-reveal" aria-hidden="true"><LifeBuoy className="action-icon" />{c('Bize yaz', 'Write to us')}</span>
                            </a>
                        </div>
                    </div>
                    <div className="downloads">
                        <span className="vision">{c('Tarayıcında çalışır, kurulum yok', 'Runs in your browser, nothing to install')}</span>
                        <div className="badges">
                            <Link className="badge" to="/login">{c('Giriş yap', 'Log in')}</Link>
                            <Link className="badge solid" to="/register">{c('Ücretsiz başla', 'Get started for free')}</Link>
                        </div>
                    </div>
                </div>
                <div className="footer-main">
                    <nav className="columns" aria-label={c('Alt menü', 'Footer')}>
                        {columns.map(col => (
                            <div key={col.title}>
                                <h2>{col.title}</h2>
                                <ul>{col.items.map(item => <li key={item.label}>{entry(item)}</li>)}</ul>
                            </div>
                        ))}
                    </nav>
                    <div className="bottom">
                        <div className="brand-social">
                            <Link className="brand" to="/" aria-label="NextStep"><BrandMark size={28} inverted /></Link>
                            <div className="social">
                                <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
                                <a href={`mailto:${SUPPORT_EMAIL}`} aria-label={SUPPORT_EMAIL}><Mail /></a>
                            </div>
                        </div>
                        <div className="legal">
                            <span>© {new Date().getFullYear()} NextStep</span>
                            <span className="made">
                                <Heart size={16} color="#fb2c36" fill="#fb2c36" aria-label={c('Sevgiyle', 'Made with love')} />
                                {c('ile yapıldı:', 'for')}
                                <RotatingWord words={[c('yeni mezunlar için', 'new graduates'), c('kariyer değiştirenler için', 'career switchers'), c('uzaktan çalışanlar için', 'remote workers'), c('stajyer adayları için', 'internship seekers')]} />
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
