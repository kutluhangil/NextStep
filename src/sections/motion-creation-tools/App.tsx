import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Columns3, LayoutList } from 'lucide-react';
import { Stage } from '../shared/Stage';
import { useCopy } from '../shared/playback';
import { KanbanPreview, ListPreview, ReminderPreview } from './previews';
import './style.css';
import './overrides.css';

export default function Tools() {
    const c = useCopy();
    const [active, setActive] = useState(0);
    const [previous, setPrevious] = useState<number | null>(null);
    const [indicator, setIndicator] = useState({ left: 4, width: 0 });
    const buttons = useRef<(HTMLButtonElement | null)[]>([]);
    const timer = useRef(0);

    const tools = [
        { id: 'list', icon: LayoutList, color: '#00ddb3', name: c('Başvuru listesi', 'Application list'), text: c('Şirket, pozisyon, maaş aralığı, çalışma şekli ve CV sürümü aynı satırda. Durumu listeden çıkmadan değiştir, sonra Excel ya da PDF olarak indir.', 'Company, role, salary range, work style and CV version on one row. Change a status without leaving the list, then download it as Excel or PDF.'), Preview: ListPreview },
        { id: 'kanban', icon: Columns3, color: '#ff8eed', name: c('Kanban panosu', 'Kanban board'), text: c('Her aşama kendi sütununda. Hangi başvurunun nerede beklediğini tek bakışta gör ve sıradaki aşamaya geçir.', 'Every stage gets its own column. See where each application is waiting and move it to the next one.'), Preview: KanbanPreview },
        { id: 'alerts', icon: Bell, color: '#ffbf00', name: c('Takip hatırlatma', 'Follow-up reminders'), text: c('Başvuruya bir takip tarihi ekle. Günü gelince NextStep panelinde öne çıkar, izin verirsen tarayıcı bildirimi de gönderir.', 'Give an application a follow-up date. On the day it moves to the top of your dashboard, with a browser alert if you allow it.'), Preview: ReminderPreview },
    ];

    useLayoutEffect(() => {
        const update = () => {
            const button = buttons.current[active];
            if (button) setIndicator({ left: button.offsetLeft, width: button.offsetWidth });
        };
        update();
        void document.fonts.ready.then(update);
        window.addEventListener('resize', update);
        return () => window.removeEventListener('resize', update);
    }, [active, c]);
    useEffect(() => () => window.clearTimeout(timer.current), []);

    const select = (i: number) => {
        if (i === active) return;
        window.clearTimeout(timer.current);
        setPrevious(active);
        setActive(i);
        timer.current = window.setTimeout(() => setPrevious(null), 400);
    };

    const panel = (i: number, leaving = false) => {
        const tool = tools[i];
        return (
            <div
                key={tool.id}
                id={leaving ? undefined : `panel-${tool.id}`}
                role={leaving ? undefined : 'tabpanel'}
                aria-labelledby={`tab-${tool.id}`}
                aria-hidden={leaving || undefined}
                inert={leaving}
                className={`panel ${leaving ? 'outgoing' : 'incoming'}`}
            >
                <div className="copy">
                    <h3>{tool.name}</h3>
                    <p>{tool.text}</p>
                    <Link className="cta" to="/register">{c('Kullanmaya başla', 'Start tracking')}</Link>
                </div>
                <div className="preview"><Stage width={800} height={450} label={tool.name}><tool.Preview /></Stage></div>
            </div>
        );
    };

    return (
        <div className="section-wrap">
            <section className="motion-tools" aria-labelledby="tools-title">
                <header>
                    <h2 id="tools-title">{c('İş araman artık çok sade', 'Your job search, simplified')}</h2>
                    <p>{c('Tabloda satır kovalamayı bırak. Başvuruyu bir kez kaydet; ister listede ister panoda izle, takip gününü NextStep hatırlatsın.', 'Stop chasing spreadsheet rows. Log an application once, follow it in a list or on a board, and let NextStep remember the follow-up.')}</p>
                </header>
                <div className="tab-wrap">
                    <div className="tabs" role="tablist" aria-label={c('Görünümler', 'Views')}>
                        <div className="indicator" style={indicator} />
                        {tools.map((tool, i) => (
                            <button
                                key={tool.id}
                                ref={el => { buttons.current[i] = el; }}
                                id={`tab-${tool.id}`}
                                role="tab"
                                aria-selected={active === i}
                                aria-controls={active === i ? `panel-${tool.id}` : undefined}
                                tabIndex={active === i ? 0 : -1}
                                onClick={() => select(i)}
                                onKeyDown={e => {
                                    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
                                    e.preventDefault();
                                    const next = e.key === 'Home' ? 0 : e.key === 'End' ? 2 : (i + (e.key === 'ArrowRight' ? 1 : 2)) % 3;
                                    select(next);
                                    buttons.current[next]?.focus();
                                }}
                            >
                                <tool.icon size={24} color={tool.color} />
                                <span>{tool.name}</span>
                            </button>
                        ))}
                    </div>
                </div>
                <div className="card">
                    {previous !== null && panel(previous, true)}
                    {panel(active)}
                </div>
            </section>
        </div>
    );
}
