import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Stage } from '../shared/Stage';
import { useCopy } from '../shared/playback';
import { showcaseCards } from './cards';
import './style.css';
import './overrides.css';

const PLATFORMS = ['LinkedIn', 'Kariyer.net', 'Indeed', 'Glassdoor', 'Wellfound', 'Greenhouse', 'Lever', 'Workday'];

export default function Showcase() {
    const c = useCopy();
    const carousel = useRef<HTMLDivElement>(null);
    const [edges, setEdges] = useState({ left: true, right: false });

    useEffect(() => {
        const el = carousel.current;
        if (!el) return;
        const update = () => setEdges({ left: el.scrollLeft <= 1, right: el.scrollLeft >= el.scrollWidth - el.clientWidth - 1 });
        el.addEventListener('scroll', update, { passive: true });
        const observer = new ResizeObserver(update);
        observer.observe(el);
        return () => {
            el.removeEventListener('scroll', update);
            observer.disconnect();
        };
    }, []);

    const move = (direction: number) => {
        const el = carousel.current;
        const card = el?.firstElementChild;
        if (el && card) el.scrollBy({ left: direction * (card.getBoundingClientRect().width + 24), behavior: 'smooth' });
    };

    return (
        <section className="customer-showcase" aria-label={c('Öne çıkan özellikler', 'Feature showcase')}>
            <div className="trusted">
                <p>{c('Hangi siteden başvurursan başvur, hepsi aynı listede', 'Wherever you apply, it all lands in one list')}</p>
                <div className="company-logos">
                    {PLATFORMS.map(name => <span className="platform" key={name}>{name}</span>)}
                </div>
            </div>
            <div className="showcase">
                <div className="carousel" ref={carousel} tabIndex={0} aria-label={c('Özellik kartları', 'Feature cards')}>
                    {showcaseCards(c).map(card => (
                        <div className="card-slide" key={card.title}>
                            <a className="customer-card" href={card.href} style={{ background: card.bg }}>
                                <Stage width={320} height={440}>{card.art}</Stage>
                                <span className="card-title" style={{ color: card.dark ? '#09090b' : '#fff' }}>{card.title}</span>
                                <span className="card-border" />
                            </a>
                        </div>
                    ))}
                </div>
                <div className="controls">
                    <button type="button" aria-label={c('Önceki', 'Previous')} disabled={edges.left} onClick={() => move(-1)}><ChevronLeft size={20} /></button>
                    <button type="button" aria-label={c('Sonraki', 'Next')} disabled={edges.right} onClick={() => move(1)}><ChevronRight size={20} /></button>
                </div>
            </div>
        </section>
    );
}
