import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { Stage } from '../shared/Stage';
import { useCopy } from '../shared/playback';
import { tileRows } from './tiles';
import './style.css';
import './overrides.css';

export default function StageLibrary({ onSearch }: { onSearch: () => void }) {
    const c = useCopy();
    return (
        <section className="library" aria-labelledby="library-title">
            <div className="intro">
                <h2 id="library-title">{c('Her aşama için bir kart, her kart canlı', 'A card for every stage, every card alive')}</h2>
                <p>{c('Süreçte, mülakat, teklif, yanıt yok: 10 hazır durum seni bekliyor.', 'In progress, interview, offer, no reply: ten stages are ready for you.')}</p>
                <button className="search-trigger" onClick={onSearch}>
                    <Search size={24} />
                    <span>{c('Aşama veya özellik ara...', 'Search stages or features...')}</span>
                    <kbd>⌘K</kbd>
                </button>
            </div>
            <div className="gallery">
                <div className="fade left" />
                <div className="fade right" />
                <div className="fade bottom" />
                {tileRows(c).map((row, i) => (
                    <div className={`carousel ${i === 1 ? 'reverse' : ''}`} key={i}>
                        {[...row, ...row].map((tile, j) => (
                            <div className="card" key={j} title={tile.name} style={{ background: tile.bg }} aria-hidden={j >= row.length || undefined}>
                                <Stage width={280} height={184} label={tile.name}>{tile.art}</Stage>
                            </div>
                        ))}
                    </div>
                ))}
                <Link className="explore" to="/register">{c('Hepsini ücretsiz kullan', 'Use them all for free')}</Link>
            </div>
        </section>
    );
}
