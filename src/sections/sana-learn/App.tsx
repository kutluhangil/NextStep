import { useEffect, useState } from 'react';
import { BellRing, ChartNoAxesColumn, Columns3, PenLine } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppLink, useCopy } from '../shared/hooks';
import { GITHUB_URL } from '../shared/links';
import LiveDemo from './LiveDemo';
import './style.css';

const PROMOS = ['score', 'dot', 'bell', 'kanban', 'date', 'funnel'];

export default function ApplicationTracking() {
    const c = useCopy();
    const appLink = useAppLink();
    const [pinned, setPinned] = useState(true);

    // The floating links step aside for the footer and while the demo is in use.
    useEffect(() => {
        const covering = new Set<Element>();
        const observer = new IntersectionObserver(entries => {
            entries.forEach(({ target, isIntersecting }) => (isIntersecting ? covering.add(target) : covering.delete(target)));
            setPinned(covering.size === 0);
        }, { rootMargin: '0px 0px -120px 0px' });
        document.querySelectorAll('.footer-root, .demo').forEach(element => observer.observe(element));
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
                <LiveDemo />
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
