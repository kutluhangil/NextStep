import { useEffect, useRef, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { useCopy } from '../shared/hooks';

const PHOTO_BASE = 1000;

/** The laptop photo with the real app running on its screen. */
export default function LiveDemo() {
    const c = useCopy();
    const stage = useRef<HTMLDivElement>(null);
    const closeButton = useRef<HTMLButtonElement>(null);
    const openButton = useRef<HTMLButtonElement>(null);
    const [near, setNear] = useState(false);
    const [ready, setReady] = useState(false);
    const [expanded, setExpanded] = useState(false);

    useEffect(() => {
        const element = stage.current;
        if (!element) return;
        // The page is laid out at 1000 px and follows the photo through one factor.
        const resize = new ResizeObserver(() => element.style.setProperty('--k', String(element.clientWidth / PHOTO_BASE)));
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            setNear(true);
            observer.disconnect();
        }, { rootMargin: '200px' });
        resize.observe(element);
        observer.observe(element);
        return () => { resize.disconnect(); observer.disconnect(); };
    }, []);

    useEffect(() => {
        if (!expanded) return;
        const opener = openButton.current;
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setExpanded(false); };
        window.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        closeButton.current?.focus();
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
            opener?.focus({ preventScroll: true });
        };
    }, [expanded]);

    return (
        <>
            <div className="demo-bar">
                <p>{c('Ekrandaki uygulama canlı: tıkla, dene. Giriş gerekmez, örnek kayıtlar yenileyince sıfırlanır.', 'The app on the screen is live: click around. No sign-in, and the sample entries reset on reload.')}</p>
                <button ref={openButton} type="button" className="enlarge" onClick={() => { setNear(true); setExpanded(true); }}>
                    <Maximize2 width={15} height={15} strokeWidth={1.8} aria-hidden="true" />{c('Büyüterek dene', 'Try it larger')}
                </button>
            </div>
            <div ref={stage} className="laptop">
                <picture>
                    <source media="(max-width: 950px)" srcSet="/landing/desk-1200.webp" />
                    <img className="product-photo" src="/landing/desk-2800.webp" width="4400" height="3712" fetchPriority="high" alt={c('Kitap ve klasörlerin üstünde, NextStep açık bir dizüstü bilgisayar', 'A laptop running NextStep on top of a pile of books and binders')} />
                </picture>
                {expanded && <div className="demo-backdrop" onClick={() => setExpanded(false)} />}
                <div className={`demo ${ready ? 'ready' : ''} ${expanded ? 'expanded' : ''}`} role={expanded ? 'dialog' : undefined} aria-modal={expanded || undefined} aria-label={expanded ? c('Canlı demo', 'Live demo') : undefined}>
                    {near && <iframe src="/demo.html" title={c('NextStep canlı demo', 'NextStep live demo')} onLoad={() => setReady(true)} />}
                    {expanded && (
                        <button ref={closeButton} type="button" className="demo-close" onClick={() => setExpanded(false)}>
                            <X width={18} height={18} strokeWidth={1.8} aria-hidden="true" />{c('Kapat', 'Close')}
                        </button>
                    )}
                </div>
            </div>
        </>
    );
}
