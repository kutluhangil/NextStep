import { useRef, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { useAppLink, useCopy, useInView } from '../shared/hooks';
import './style.css';

// Left and top in % of the card, width in % of the card, drift in px, seconds.
const TILES = [
    { image: 'handshake', x: 26, y: 54, w: 12, ratio: '4/5', dx: -30, dy: -90, from: 0.7, to: 1.15, s: 19 },
    { image: 'kanban', x: 40, y: 12, w: 19, ratio: '4/5', dx: 26, dy: 40, from: 0.8, to: 1.12, s: 23 },
    { image: 'notes', x: 63, y: 38, w: 13, ratio: '4/5', dx: 46, dy: -60, from: 0.75, to: 1.2, s: 17 },
    { image: 'score', x: 84, y: 10, w: 6, ratio: '4/5', dx: -40, dy: 50, from: 0.8, to: 1.7, s: 21 },
    { image: 'blue', x: 88, y: 72, w: 5, ratio: '4/5', dx: -70, dy: -80, from: 0.7, to: 1.8, s: 25 },
    { image: 'desk', x: 51, y: 84, w: 11, ratio: '5/4', dx: -20, dy: -70, from: 0.7, to: 1.1, s: 20 },
    { image: 'orange', x: 20, y: -9, w: 7, ratio: '5/4', dx: 40, dy: 50, from: 0.6, to: 1.1, s: 18 },
    { image: 'window', x: 76, y: 60, w: 9, ratio: '4/5', dx: 30, dy: 60, from: 0.6, to: 1.2, s: 22 },
];

export default function StartToday() {
    const c = useCopy();
    const appLink = useAppLink();
    const card = useRef<HTMLDivElement>(null);
    const playing = useInView(card);

    return (
        <section className="summit-section" aria-labelledby="start-title">
            <div ref={card} className={`summit-card ${playing ? 'playing' : ''}`}>
                <div className="card-content">
                    <div className="chip">{c('Ücretsiz', 'Free')}</div>
                    <h2 id="start-title">{c('Bugün başla', 'Start today')}<br /><span>{c('Tek başvuruyla', 'With one application')}</span></h2>
                    <Link className="summit-button" to={appLink('/add')}>{c('İlk başvurunu ekle', 'Add your first application')}</Link>
                </div>
                <div className="collage" aria-hidden="true">
                    {TILES.map(tile => (
                        <img
                            key={tile.image}
                            src={`/landing/tile-${tile.image}.webp`}
                            alt=""
                            loading="lazy"
                            style={{
                                left: `${tile.x}%`, top: `${tile.y}%`, width: `${tile.w}%`, aspectRatio: tile.ratio, animationDuration: `${tile.s}s`,
                                '--dx': `${tile.dx}px`, '--dy': `${tile.dy}px`, '--from': tile.from, '--to': tile.to,
                            } as CSSProperties}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
