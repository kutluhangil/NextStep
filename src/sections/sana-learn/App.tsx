import { useEffect, useState } from 'react';
import { BellRing, ChartNoAxesColumn, Columns3, PenLine } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppLink, useCopy } from '../shared/hooks';
import { GITHUB_URL } from '../shared/links';
import './style.css';

const PROMOS = ['score', 'dot', 'bell', 'kanban', 'date', 'funnel'];

export default function ApplicationTracking() {
    const c = useCopy();
    const appLink = useAppLink();
    const [pinned, setPinned] = useState(true);

    // The two floating links step aside once the footer arrives.
    useEffect(() => {
        const footer = document.querySelector('.footer-root');
        if (!footer) return;
        const observer = new IntersectionObserver(([entry]) => setPinned(!entry.isIntersecting));
        observer.observe(footer);
        return () => observer.disconnect();
    }, []);

    const features = [
        { icon: PenLine, title: c('Kaydet', 'Log'), text: c('Şirket, maaş ve ilan tek formda', 'Company, salary and listing in one form') },
        { icon: Columns3, title: c('Takip et', 'Track'), text: c('On aşama, liste ya da Kanban', 'Ten stages, as a list or a board') },
        { icon: BellRing, title: c('Hatırla', 'Remember'), text: c('Takip tarihi gelince bildirim al', 'A nudge when a follow-up is due') },
        { icon: ChartNoAxesColumn, title: c('Ölç', 'Measure'), text: c('Hangi kaynağın dönüş getirdiğini gör', 'See which source gets replies') },
    ];

    return (
        <>
            <section id="tracking" className="learn-section" aria-labelledby="tracking-title">
                <div className="intro">
                    <h2 id="tracking-title">{c('Başvuru takibi', 'Application tracking')}</h2>
                    <p>{c('Tablo, takvim ve not defterinin işini tek listede yapan, sana ait bir başvuru defteri.', 'A log of your own that does the work of the spreadsheet, the calendar and the notebook.')}</p>
                    <Link className="button explore" to={appLink('/applications')}>{c('Takibe başla', 'Start tracking')}</Link>
                </div>
                <div className="features">
                    {features.map(({ icon: Icon, title, text }) => (
                        <div className="feature" key={title}>
                            <Icon width={20} height={20} strokeWidth={1.7} aria-hidden="true" />
                            <strong>{title}</strong><span>{text}</span>
                        </div>
                    ))}
                </div>
                <picture>
                    <source media="(max-width: 950px)" srcSet="/landing/desk-1200.webp" />
                    <img
                        className="product-photo"
                        src="/landing/desk-2800.webp"
                        width="4400"
                        height="3712"
                        fetchPriority="high"
                        alt={c('Kitap ve klasörlerin üstünde, NextStep açık bir dizüstü bilgisayar', 'A laptop running NextStep on top of a pile of books and binders')}
                    />
                </picture>
            </section>
            <a className={`notice ${pinned ? '' : 'away'}`} href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                {c('NextStep ücretsiz ve açık kaynak.', 'NextStep is free and open source.')}
            </a>
            <Link className={`release ${pinned ? '' : 'away'}`} to={appLink('/cv')}>
                <div className="release-images" aria-hidden="true">
                    {PROMOS.map((name, i) => <img key={name} className={`release-icon icon-${i}`} src={`/landing/promo-${name}.webp`} alt="" />)}
                </div>
                <span className="button">{c('CV’ni tarayıcıda puanla', 'Score your CV in the browser')}</span>
            </Link>
        </>
    );
}
