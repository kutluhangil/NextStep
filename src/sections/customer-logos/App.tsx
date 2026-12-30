import { useEffect, useState } from 'react';
import { JOB_BOARDS } from '../../lib/platforms';
import { useCopy } from '../shared/hooks';
import './style.css';

const INITIAL: (string | null)[] = JOB_BOARDS.slice(0, 7);
const slotCount = () => (window.innerWidth <= 950 ? 3 : 7);

function shuffle<T>(values: T[]): T[] {
    const result = [...values];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

/** One random slot fades out and swaps every two seconds; a name never shows twice. */
export default function CustomerLogos() {
    const c = useCopy();
    const [slots, setSlots] = useState(INITIAL);
    const [fading, setFading] = useState<number | null>(null);

    useEffect(() => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let shown = [...INITIAL];
        let count = slotCount();
        let positions: number[] = [];
        let replacements: string[] = [];
        let timer = 0;
        let fadeTimer = 0;

        const tick = () => {
            if (!positions.length) positions = shuffle(Array.from({ length: count }, (_, i) => i));
            if (!replacements.length) replacements = shuffle(JOB_BOARDS.filter(name => !shown.slice(0, count).includes(name)));
            const index = positions.pop()!;
            const name = replacements.pop()!;
            setFading(index);
            fadeTimer = window.setTimeout(() => {
                shown = shown.map((current, i) => (i === index ? name : current === name ? null : current));
                setSlots([...shown]);
                setFading(null);
            }, 1000);
        };
        const start = () => { window.clearInterval(timer); timer = window.setInterval(tick, 2000); };
        const onResize = () => {
            if (slotCount() === count) return;
            count = slotCount();
            window.clearTimeout(fadeTimer);
            shown = [...INITIAL];
            positions = [];
            replacements = [];
            setSlots(shown);
            setFading(null);
            start();
        };
        const onVisibility = () => (document.hidden ? window.clearInterval(timer) : start());

        start();
        window.addEventListener('resize', onResize);
        document.addEventListener('visibilitychange', onVisibility);
        return () => {
            window.clearInterval(timer);
            window.clearTimeout(fadeTimer);
            window.removeEventListener('resize', onResize);
            document.removeEventListener('visibilitychange', onVisibility);
        };
    }, []);

    return (
        <section className="customer-logos" aria-label={c('İlan kaynakları', 'Listing sources')}>
            <p>{c('İlanı nerede bulduysan, kaydı burada', 'Wherever you find the listing, log it here')}</p>
            <div className="logo-grid" aria-hidden="true">
                {slots.map((name, index) => (
                    <div className={`slot ${fading === index ? 'faded' : ''}`} key={index}>{name}</div>
                ))}
            </div>
        </section>
    );
}
