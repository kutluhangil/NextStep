import { Link } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { useCopy } from '../shared/playback';
import './style.css';
import './overrides.css';

const LIGHT = '#b5ffe4';
const MINT = '#5ff9d2';

/** Eyes sit at the given point and blink out of step. */
function Eyes({ x, y, delay }: { x: number; y: number; delay: number }) {
    return (
        <g className="eyes" style={{ animationDelay: `${delay}s` }} fill="#0b3534">
            <circle cx={x - 13} cy={y} r="5.5" /><circle cx={x + 13} cy={y} r="5.5" />
            <path d={`M${x - 8} ${y + 13}q8 8 16 0`} stroke="#0b3534" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
    );
}

function Pebbles() {
    return (
        <svg viewBox="0 0 975 305" aria-hidden="true">
            <circle cx="62" cy="246" r="59" fill={LIGHT} />
            <ellipse cx="180" cy="204" rx="64" ry="102" fill={MINT} transform="rotate(-10 180 204)" />
            <g strokeLinejoin="round" strokeWidth="40">
                <path d="M292 206 352 226 340 284 270 258Z" fill={LIGHT} stroke={LIGHT} />
                <path d="M352 110 398 110 412 146 390 176 354 174 336 142Z" fill={MINT} stroke={MINT} />
                <path d="M432 196 524 246Q470 288 388 284Z" fill={MINT} stroke={MINT} />
                <path d="M496 24 544 36 546 74 482 128 446 108 446 78Z" fill={LIGHT} stroke={LIGHT} />
                <path d="M580 74 690 64 712 96 688 126 598 134 576 102Z" fill={MINT} stroke={MINT} />
                <path d="M802 106 934 134 896 284 820 270Z" fill={MINT} stroke={MINT} />
                <path d="M890 36 938 36 954 88 876 92Z" fill={LIGHT} stroke={LIGHT} />
            </g>
            <rect x="562" y="172" width="84" height="138" rx="42" fill={LIGHT} transform="rotate(-34 604 240)" />
            <circle cx="722" cy="210" r="63" fill={MINT} />
            <Eyes x={180} y={178} delay={0} /><Eyes x={644} y={90} delay={-1.4} /><Eyes x={722} y={200} delay={-2.6} /><Eyes x={862} y={190} delay={-0.7} /><Eyes x={500} y={66} delay={-3.3} />
        </svg>
    );
}

export default function FinalCta() {
    const c = useCopy();
    const isAuthenticated = useAppStore(s => s.isAuthenticated);
    return (
        <section className="create-section" aria-labelledby="create-title">
            <div className="section-container">
                <div className="create-card">
                    <div className="card-copy">
                        <h2 id="create-title">{c('Kaydet, takip et, işe gir.', 'Log it, track it, land it.')}</h2>
                        <p>{c('İlk başvurunu bugün ekle, gerisini listene bırak.', 'Add your first application today and let your list do the rest.')}</p>
                        <Link className="get-started" to={isAuthenticated ? '/dashboard' : '/register'}>{isAuthenticated ? c('Panele git', 'Open dashboard') : c('Başla, ücretsiz!', "Get started - it's free!")}</Link>
                    </div>
                    <div className="illustration"><Pebbles /></div>
                </div>
            </div>
        </section>
    );
}
