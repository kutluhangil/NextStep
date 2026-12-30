import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Bell, CalendarDays, Columns3, FileText, Globe, LayoutList, PieChart } from 'lucide-react';
import { Mascot } from '../shared/Mascot';
import { Spark } from '../shared/Bits';
import { Stage } from '../shared/Stage';
import { STATUSES } from '../shared/statuses';
import { useCopy, useInView, useReducedMotion } from '../shared/playback';
import { CodePanel } from './CodePanel';
import './style.css';
import './overrides.css';

function Stat({ value, label, icon }: { value: string; label: string; icon?: ReactNode }) {
    return <div className="card stat"><h3>{value}</h3><p>{label}</p>{icon && <span className="gauge">{icon}</span>}</div>;
}

/** The real weights of the ATS score, counting up once when they scroll into view. */
function ScoreWeights() {
    const c = useCopy();
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, '-120px');
    const reduced = useReducedMotion();
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (!inView || reduced) return;
        let id = 0;
        const start = performance.now();
        const tick = (now: number) => {
            const p = Math.min(1, (now - start) / 1000);
            setProgress(1 - (1 - p) ** 3);
            if (p < 1) id = requestAnimationFrame(tick);
        };
        id = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(id);
    }, [inView, reduced]);

    const shown = reduced ? 1 : progress;
    const rows = [
        { name: c('Anahtar kelime', 'Keywords'), value: 30, note: c('ATS puanında en büyük pay', 'The biggest share of the ATS score'), color: 'green' },
        { name: c('Bölümler', 'Sections'), value: 25, note: c('Deneyim, eğitim, beceriler', 'Experience, education, skills'), color: 'orange' },
        { name: c('Uzunluk', 'Length'), value: 20, note: c('İletişim bilgisi de 20 puan', 'Contact details are worth 20 too'), color: 'gray' },
    ];
    return (
        <div className="card sizes" ref={ref}>
            {rows.map(r => (
                <div className="size-row" key={r.name}>
                    <div className="size-title"><span>{r.name}</span><span>{Math.round(r.value * shown)}</span></div>
                    <div className="track"><div className={r.color} style={{ width: `${(r.value / 32) * 100 * shown}%` }} /></div>
                    <p>{r.note}</p>
                </div>
            ))}
        </div>
    );
}

export default function Metrics() {
    const c = useCopy();
    const [stage, setStage] = useState(0);
    const [hover, setHover] = useState(false);
    const status = STATUSES[stage];
    const code = (text: string) => <span className="str">"{text}"</span>;

    return (
        <div id="motion-runtime">
            <section className="runtime" aria-labelledby="metrics-title">
                <div className="intro">
                    <p>{c('Açık kaynak, MIT lisanslı', 'Open source, MIT licensed')}</p>
                    <h2 id="metrics-title">{c('Tahmin yok, analiz kendi kayıtlarından gelir', 'No guesswork, analytics from your own records')}</h2>
                </div>
                <div className="platforms" aria-hidden="true">
                    {[LayoutList, Columns3, PieChart, FileText, CalendarDays, Bell].map((Icon, i) => <Icon key={i} size={24} color="#a1a1aa" />)}
                </div>
                <div className="grid">
                    <div className="left-grid">
                        <div className="column">
                            <Stat value="10" label={c('hazır başvuru aşaması', 'ready-made stages')} />
                            <div className="card dev">
                                <div className="card-heading"><h3>{c('Yedeğin okunur', 'Readable backup')}</h3><p>{c('JSON olarak indir, geri yükle', 'download as JSON, load it back')}</p></div>
                                <CodePanel tabs={['JSON', 'Excel', 'PDF']} className="dev-code">
                                    {'{\n  '}{code('exportedAt')}: {code('2027-01-04')}{',\n  '}{code('applications')}{': [\n    {\n      '}{code('companyName')}:{'\n        '}{code('Atlas Oyun')}{',\n      '}{code('position')}:{'\n        '}{code('UI Engineer')}{',\n      '}{code('cvVersion')}: {code('v3')}{'\n    }\n  ]\n}'}
                                </CodePanel>
                            </div>
                        </div>
                        <div className="column">
                            <ScoreWeights />
                            <Stat value="5" label={c('ATS puan ekseni', 'ATS scoring axes')} />
                        </div>
                    </div>
                    <div className="right-grid">
                        <div className="stats-pair">
                            <Stat value="3" label={c('dışa aktarma biçimi', 'export formats')} />
                            <Stat value="2" label={c('arayüz dili: Türkçe, İngilizce', 'interface languages: Turkish, English')} icon={<Globe size={44} strokeWidth={1.5} />} />
                        </div>
                        <div className="card interactive">
                            <div className="card-heading"><h3>{c('Dokun, aşama ilerlesin', 'Tap to move the stage')}</h3><p>{c('karaktere tıkla, kaydın değişimini izle', 'click the character and watch the record change')}</p></div>
                            <div className="interactive-body">
                                <div className="animation-area">
                                    <button className="coin-demo" aria-label={c('Sonraki aşama', 'Next stage')} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onClick={() => setStage(s => (s + 1) % STATUSES.length)}>
                                        <Stage width={300} height={300}>
                                            <svg className="absolute inset-0" width="300" height="300" viewBox="0 0 300 300"><path className="ns-pulse" d="M150 8c14 88 54 128 142 142-88 14-128 54-142 142C136 204 96 164 8 150c88-14 128-54 142-142Z" fill="#8f7bff" /></svg>
                                            <Spark x={48} y={186} size={30} color="#ffbf00" /><Spark x={222} y={66} size={20} color="#3a86ff" delay={-1} /><Spark x={92} y={62} size={16} color={status.color} delay={-0.5} />
                                            <div className="absolute left-[66px] top-[72px]"><Mascot id="mint" size={168} mood={hover ? 'celebrate' : 'idle'} /></div>
                                        </Stage>
                                    </button>
                                </div>
                                <CodePanel className="code-art">
                                    {'{\n  '}{code('companyName')}: {code('Mavi Fintek')}{',\n  '}{code('position')}: {code('React Dev')}{',\n  '}{code('platform')}: {code('LinkedIn')}{',\n  '}{code('priority')}: {code('Yüksek')}{',\n\n  '}
                                    <mark key={stage} className="ns-pop" style={{ background: `${status.color}40` }}>{code('status')}: {code(status.tr)}</mark>
                                    {',\n\n  '}{code('followUpDate')}:{'\n    '}{code('2027-01-16')}{',\n  '}{code('cvVersion')}: {code('v3')}{'\n}'}
                                </CodePanel>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
