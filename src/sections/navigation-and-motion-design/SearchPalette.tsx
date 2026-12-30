import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, TrendingUp } from 'lucide-react';
import { searchTargets } from '../shared/links';
import { useCopy } from '../shared/playback';

export function SearchPalette({ close }: { close: () => void }) {
    const c = useCopy();
    const navigate = useNavigate();
    const [query, setQuery] = useState('');
    const input = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const previous = document.activeElement as HTMLElement | null;
        const overflow = document.body.style.overflow;
        input.current?.focus();
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = overflow;
            previous?.focus({ preventScroll: true });
        };
    }, []);

    const q = query.trim().toLocaleLowerCase('tr');
    const results = searchTargets(c).filter(t => `${t.label} ${t.words}`.toLocaleLowerCase('tr').includes(q));
    const trending = [c('mülakat', 'interview'), 'ats', c('teklif', 'offer'), 'kanban', 'cv', 'excel', c('hatırlatma', 'reminder')];

    const go = (href: string) => {
        close();
        if (href.startsWith('/')) navigate(href);
        // Wait for the scroll lock and focus restore to finish before jumping.
        else window.setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }), 0);
    };

    return (
        <div className="search-backdrop" onMouseDown={close}>
            <div className="search-modal" role="dialog" aria-modal="true" aria-label={c('NextStep içinde ara', 'Search NextStep')} onMouseDown={e => e.stopPropagation()}>
                <div className="search-row">
                    <Search size={16} />
                    <input
                        ref={input}
                        placeholder={c('Aşama veya özellik ara...', 'Search stages or features...')}
                        aria-label={c('Arama', 'Search')}
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && results[0] && go(results[0].href)}
                    />
                </div>
                {!q && (
                    <div className="search-content">
                        <p>{c('Sık arananlar', 'Trending')}</p>
                        <div className="chips">
                            {trending.map(t => (
                                <button key={t} onClick={() => { setQuery(t); input.current?.focus(); }}>
                                    <TrendingUp size={16} />
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
                <div className="search-results">
                    {results.map(t => (
                        <button key={t.label} onClick={() => go(t.href)}>
                            <Search size={16} />
                            {t.label}
                        </button>
                    ))}
                    {!results.length && <p>{c(`"${query}" için sonuç yok.`, `No results for "${query}".`)}</p>}
                </div>
            </div>
        </div>
    );
}
